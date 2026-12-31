-- 030: issue immutable receipt documents for successful payments recorded before receipt issuance shipped.
WITH successful_payments AS (
  SELECT p.id AS payment_id,p.invoice_id,i.invoice_number,i.booking_id,i.customer_id,
         i.currency,p.amount,COALESCE(p.payment_method,p.provider,'other') AS payment_method,
         COALESCE(p.paid_at,p.created_at) AS paid_at,i.total_amount,i.bill_to_snapshot,
         COALESCE(p.raw_reference,'{}'::jsonb) AS reference_snapshot,
         GREATEST(i.total_amount-SUM(p.amount) OVER (
           PARTITION BY p.invoice_id
           ORDER BY COALESCE(p.paid_at,p.created_at),p.id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
         ),0)::numeric(14,2) AS balance_after,
         to_char(COALESCE(p.paid_at,p.created_at) AT TIME ZONE 'Asia/Makassar','YYYYMM') AS period_key
  FROM payments p
  JOIN invoices i ON i.id=p.invoice_id
  WHERE p.status='succeeded'
),
missing AS (
  SELECT s.*
  FROM successful_payments s
  WHERE NOT EXISTS (SELECT 1 FROM payment_receipts r WHERE r.payment_id=s.payment_id)
),
period_counts AS (
  SELECT period_key,COUNT(*)::bigint AS item_count
  FROM missing GROUP BY period_key
),
period_sequences AS (
  SELECT pc.period_key,pc.item_count,
         GREATEST(COALESCE(ds.next_number,1),COALESCE((
           SELECT MAX(split_part(r.receipt_number,'-',3)::bigint)+1
           FROM payment_receipts r
           WHERE r.receipt_number ~ ('^RCT-'||pc.period_key||'-[0-9]{4,}
),
numbered AS (
  SELECT m.*,ps.start_number+
    ROW_NUMBER() OVER (PARTITION BY m.period_key ORDER BY m.paid_at,m.payment_id)-1 AS sequence_number
  FROM missing m JOIN period_sequences ps USING(period_key)
)
INSERT INTO payment_receipts(
  payment_id,invoice_id,invoice_number,booking_id,customer_id,receipt_number,
  currency,amount,payment_method,paid_at,balance_after,bill_to_snapshot,reference_snapshot
)
SELECT n.payment_id,n.invoice_id,n.invoice_number,n.booking_id,n.customer_id,
       p.prefix||'-'||n.period_key||'-'||LPAD(n.sequence_number::text,4,'0'),
       n.currency,n.amount,n.payment_method,n.paid_at,n.balance_after,n.bill_to_snapshot,n.reference_snapshot
FROM numbered n
CROSS JOIN document_number_policies p
WHERE p.document_type='receipt'
ON CONFLICT(payment_id) DO NOTHING;

INSERT INTO document_sequences(document_type,period_key,next_number)
SELECT 'receipt',substring(receipt_number from '^RCT-([0-9]{6})-'),
       MAX(split_part(receipt_number,'-',3)::bigint)+1
FROM payment_receipts
WHERE receipt_number ~ '^RCT-[0-9]{6}-[0-9]{4,}

GROUP BY substring(receipt_number from '^RCT-([0-9]{6})-')
ON CONFLICT(document_type,period_key)
DO UPDATE SET next_number=GREATEST(document_sequences.next_number,EXCLUDED.next_number),updated_at=NOW();
)
         ),1))::bigint AS start_number
  FROM period_counts pc
  LEFT JOIN document_sequences ds
    ON ds.document_type='receipt' AND ds.period_key=pc.period_key
),
numbered AS (
  SELECT m.*,ps.start_number+
    ROW_NUMBER() OVER (PARTITION BY m.period_key ORDER BY m.paid_at,m.payment_id)-1 AS sequence_number
  FROM missing m JOIN period_sequences ps USING(period_key)
)
INSERT INTO payment_receipts(
  payment_id,invoice_id,invoice_number,booking_id,customer_id,receipt_number,
  currency,amount,payment_method,paid_at,balance_after,bill_to_snapshot,reference_snapshot
)
SELECT n.payment_id,n.invoice_id,n.invoice_number,n.booking_id,n.customer_id,
       p.prefix||'-'||n.period_key||'-'||LPAD(n.sequence_number::text,4,'0'),
       n.currency,n.amount,n.payment_method,n.paid_at,n.balance_after,n.bill_to_snapshot,n.reference_snapshot
FROM numbered n
CROSS JOIN document_number_policies p
WHERE p.document_type='receipt'
ON CONFLICT(payment_id) DO NOTHING;

INSERT INTO document_sequences(document_type,period_key,next_number)
SELECT 'receipt',substring(receipt_number from '^RCT-([0-9]{6})-'),
       MAX(split_part(receipt_number,'-',3)::bigint)+1
FROM payment_receipts
WHERE receipt_number ~ '^RCT-[0-9]{6}-[0-9]{4,}

GROUP BY substring(receipt_number from '^RCT-([0-9]{6})-')
ON CONFLICT(document_type,period_key)
DO UPDATE SET next_number=GREATEST(document_sequences.next_number,EXCLUDED.next_number),updated_at=NOW();

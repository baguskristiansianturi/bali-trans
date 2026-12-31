package main

import "testing"

func TestFleetCategoryLeadTimeDays(t *testing.T) {
 tests := []struct { category string; want int }{
  {"reguler",2}, {"premium",2}, {"luxury",5}, {"minibus",5}, {"minivan",5}, {"bus",7}, {"super-bus",7}, {" REGULER ",2}, {" LUXURY ",5},
 }
 for _,tt:=range tests { t.Run(tt.category,func(t *testing.T){ got,ok:=fleetCategoryLeadTimeDays(tt.category); if !ok||got!=tt.want { t.Fatalf("got (%d,%v), want (%d,true)",got,ok,tt.want) } }) }
 if _,ok:=fleetCategoryLeadTimeDays("unknown");ok { t.Fatal("unknown category must fail closed") }
}

FROM golang:1.23-alpine AS build
WORKDIR /src
COPY backend/go.mod ./go.mod
RUN go mod download
COPY backend/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/bali-trans-api .

FROM alpine:3.21
RUN addgroup -S app && adduser -S -G app app && apk add --no-cache ca-certificates tzdata
WORKDIR /app
COPY --from=build /out/bali-trans-api /app/bali-trans-api
COPY --from=build /src/migrations /app/migrations
COPY admin/ /app/admin/
ENV ADMIN_STATIC_DIR=/app/admin
USER app
EXPOSE 8080
ENTRYPOINT ["/app/bali-trans-api"]

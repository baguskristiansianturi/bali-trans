FROM golang:1.23-alpine AS build
WORKDIR /src
COPY backend/ ./
# Generate the complete module checksum file before compiling. The repository
# currently tracks go.mod but not go.sum; CI does this with go mod tidy as well.
RUN go mod tidy
# Limit compiler parallelism for small/free container builders.
RUN GOMAXPROCS=2 CGO_ENABLED=0 GOOS=linux go build -p=1 -trimpath -ldflags="-s -w" -o /out/bali-trans-api .

FROM alpine:3.21
RUN addgroup -S app && adduser -S -G app app && apk add --no-cache ca-certificates tzdata
WORKDIR /app
COPY --from=build /out/bali-trans-api /app/bali-trans-api
COPY --from=build /src/migrations /app/migrations
# Rebuild the server image whenever CMS assets change so Railway serves the current admin UI.
COPY admin/ /app/admin/
COPY member/ /app/member/
ENV ADMIN_STATIC_DIR=/app/admin
ENV MEMBER_STATIC_DIR=/app/member
USER app
EXPOSE 8080
ENTRYPOINT ["/app/bali-trans-api"]

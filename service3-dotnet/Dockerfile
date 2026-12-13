
# Buoc 1: Build ung dung bang .NET SDK 8
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

WORKDIR /src

COPY LeDinhVanRon.OrdersApi.csproj ./

RUN dotnet restore LeDinhVanRon.OrdersApi.csproj

COPY . ./

RUN dotnet publish LeDinhVanRon.OrdersApi.csproj \
    -c Release \
    -o /app/publish \
    --no-restore

# Buoc 2: Chay ung dung bang ASP.NET Runtime 8
FROM mcr.microsoft.com/dotnet/aspnet:8.0

WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080

EXPOSE 8080

ENTRYPOINT ["dotnet", "LeDinhVanRon.OrdersApi.dll"]

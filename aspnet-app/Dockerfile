# ------------------------------------------------------------------------------
# ETAPA 1: Restore (Optimización de caché para dependencias .NET)
# ------------------------------------------------------------------------------
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS restore-stage
WORKDIR /src
COPY AspNetMvcApp/*.csproj ./AspNetMvcApp/
WORKDIR /src/AspNetMvcApp
RUN dotnet restore

# ------------------------------------------------------------------------------
# ETAPA 2: Build y Publish
# ------------------------------------------------------------------------------
FROM restore-stage AS build-stage
WORKDIR /src
COPY . .
WORKDIR /src/AspNetMvcApp
RUN dotnet publish -c Release -o /app/publish /p:UseAppHost=false

# ------------------------------------------------------------------------------
# ETAPA 3: Runtime Final Ultraligero (Sin SDK ni código fuente)
# ------------------------------------------------------------------------------
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime-stage
WORKDIR /app
COPY --from=build-stage /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "AspNetMvcApp.dll"]
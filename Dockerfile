# Step 1: Use official JDK 21 runtime as base image
FROM eclipse-temurin:21-jdk-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy JAR file from target folder into container
COPY target/*.jar app.jar

# Step 4: Expose Spring Boot default port
EXPOSE 8080

# Step 5: Run the JAR
ENTRYPOINT ["java", "-jar", "app.jar"]

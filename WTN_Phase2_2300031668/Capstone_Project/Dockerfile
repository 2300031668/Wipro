FROM eclipse-temurin:21-jdk AS build
WORKDIR /work
COPY Backend/ Backend/
COPY Frontend/ Frontend/
COPY build.sh .
RUN sh build.sh

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN mkdir -p /app/data && chown 10001:10001 /app/data
COPY --from=build /work/OrbitLMS.jar /app/OrbitLMS.jar
ENV ORBIT_HOSTED=1 ORBIT_NO_BROWSER=1 PORT=10000
USER 10001:10001
EXPOSE 10000
ENTRYPOINT ["java","-XX:+UseSerialGC","-Xmx224m","-XX:ActiveProcessorCount=2","-Dsun.net.httpserver.nodelay=true","-jar","OrbitLMS.jar"]

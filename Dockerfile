# Stage 1: Build the Node.js Application
FROM node:18 AS build

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package*.json ./

RUN npm config set registry http://registry.npmjs.org/

RUN npm config get proxy
RUN npm config rm proxy
RUN npm config rm https-proxy

# Install app dependencies
RUN npm install --legacy-peer-deps

# Copy the rest of your app's source code to the container
COPY . .

# Build your Node.js application (replace "build-command" with yoursrc actual build command)
RUN npm run build

# Stage 2: Create the Nginx Image
FROM nginx:latest

COPY run.sh .

RUN chmod +x run.sh

# RUN apt update && \
#     apt-get install -y apt-transport-https && \
#     apt install -y systemctl && \
#     apt-get install -y nano && \
#     apt-get install -y git && \
#     apt install -y telnet && \
#     apt install -y curl && \
#     apt install -y net-tools && \
#     apt install -y iputils-ping

# Copy the build from Stage 1 to the Nginx default public directory
COPY --from=build /app/build /usr/share/nginx/html
COPY Ads.txt /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 for incoming HTTP traffic
EXPOSE 80

# CMD ["nginx", "-g", "daemon off;"]

# Start script when container starts
ENTRYPOINT ["./run.sh"]


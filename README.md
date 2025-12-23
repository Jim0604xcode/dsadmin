# deepsoul-admin

## Installation

Install the application dependencies by running:

npm install

## Development

# Start the application in development mode by running:

npm run serve

## Deploy to UAT

copy /env/uat.env to .env
npm run build

# if cpu is arm64

docker build --platform linux/arm64 -t react-admin-app .
docker images

docker tag <imageID> crpi-53omb0ulwhsu310m.ap-southeast-1.personal.cr.aliyuncs.com/uat_deepsoul/uat_admin_portal_react_admin_app:1761808000
9c1e609c8a26

docker push crpi-53omb0ulwhsu310m.ap-southeast-1.personal.cr.aliyuncs.com/uat_deepsoul/uat_admin_portal_react_admin_app:<timestamp>
1761808000

# if cpu is aarch64

docker build --platform linux/aarch64 -t react-admin-app .

docker tag <imageID> crpi-53omb0ulwhsu310m.ap-southeast-1.personal.cr.aliyuncs.com/uat_deepsoul/uat_admin_portal_react_admin_app:1761797662

docker push crpi-53omb0ulwhsu310m.ap-southeast-1.personal.cr.aliyuncs.com/uat_deepsoul/uat_admin_portal_react_admin_app:<timestamp>

SSH to ECS

<!-- mkdir -p /home/letsencrypt -->

docker pull crpi-53omb0ulwhsu310m.ap-southeast-1.personal.cr.aliyuncs.com/uat_deepsoul/uat_admin_portal_react_admin_app:<timestamp>

docker images
docker run -d -p 80:80 -p 443:443 -v /home/letsencrypt:/etc/letsencrypt <imageID>
docker ps
docker logs -f --tail 10 <containerID>

<!-- docker exec -it <containerID> /bin/sh
certbot --nginx -d adminportaluat.deepsoulai.com --non-interactive --agree-tos -m jimchan@deepsoulai.com --redirect  -->

negivate http://47.84.32.137:4173
negivate https://adminportaluat.deepsoulai.com

## Deploy to PROD

copy /env/prod.env to .env
npm run build

git push to prod branch trigger git workflow action

<!-- # if cpu is arm64
docker build --platform linux/amd64 -t react-admin-app .
# if cpu is x86_64
docker build --platform -t react-admin-app .

docker tag <imageID> crpi-8dq4fm7ms8sqtmq2-vpc.cn-hongkong.personal.cr.aliyuncs.com/admin_portal_react_admin_app:<timestamp>
docker tag [ImageId] crpi-8dq4fm7ms8sqtmq2.cn-hongkong.personal.cr.aliyuncs.com/deepsoul-app/admin_portal_react_admin_app:[tag]

docker login --username=itsupport@deepsoulai.com crpi-8dq4fm7ms8sqtmq2.cn-hongkong.personal.cr.aliyuncs.com

docker push crpi-8dq4fm7ms8sqtmq2.cn-hongkong.personal.cr.aliyuncs.com/deepsoul-app/admin_portal_react_admin_app:[tag]<timestamp> -->

SSH to ECS
docker pull crpi-8dq4fm7ms8sqtmq2-vpc.cn-hongkong.personal.cr.aliyuncs.com/deepsoul-app/admin_portal_react_admin_app:<timestamp>

docker ps
docker stop

docker images
docker run -d -p 80:80 -p 443:443 -v /home/letsencrypt:/etc/letsencrypt <imageID>

docker logs -f --tail 10 <containerID>

<!--

docker exec -it dd9ee35c2144 /bin/sh
certbot --nginx -d adminportal.deepsoulai.com --non-interactive --agree-tos -m itsupport@deepsoulai.com --redirect

-->

negivate http://47.239.247.52:4173
negivate https://adminportal.deepsoulai.com

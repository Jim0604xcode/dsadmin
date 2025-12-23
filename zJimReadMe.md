export timestamp=$(date "+%Y%m%d%H%M")
echo $timestamp

docker buildx build --platform linux/arm64,linux/amd64 -t crpi-53omb0ulwhsu310m.ap-southeast-1.personal.cr.aliyuncs.com/uat_deepsoul/uat_admin_portal_react_admin_app:$timestamp --push .
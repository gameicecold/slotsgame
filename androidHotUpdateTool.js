// general manifest tool
let fs = require("fs")
const path = require("path")
const {getDesFile,readDirectorySync} = require('./ReadFile')
const { exec } = require('child_process');

const currentDir = __dirname;
const isZs = true;
// 0 尼日  1 印度，2埃及
const contryTag = 0


const androidProjectDir = path.join(currentDir, 'android-002');
const androidNativeDir = path.join(currentDir, 'native');

console.log('当前目录:', currentDir);
console.log('Android项目目录:', androidProjectDir);
console.log('Native目录:', androidNativeDir);

const aName = "Fortune Casino Wizard Slots"
const appIdNM = "com.ra.fortune.slots"

var userJsonData = {}
var allFileType = {}
var allVersion = []

let getCachUserPath = function(){
    return path.join(currentDir, "cache", `userCache${contryTag}.json`)   
}

let readUserData = function(){
	var cache = getCachUserPath()
	if(fs.existsSync(cache)){
		return JSON.parse(fs.readFileSync(cache,'utf8'))
	}else{
        cache = path.join(currentDir, "cache", "userCache.json")
        return JSON.parse(fs.readFileSync(cache, 'utf8'))
    }
	return {}
}

let getAndCachePath = function(){
    let retPath = ""
    if(contryTag == 0){
        retPath = path.join(currentDir, "cache", "Niri2")
    }else if(contryTag == 1){
        retPath = path.join(currentDir, "cache", "India")
    }
    return retPath;
}

let getManifestDir = function(){
	return path.join(androidProjectDir, "data", "manifest")
}

let getSettingsJsFile = function(){
	return path.join(androidProjectDir, "data", "src", "settings.json")
}

let getApplicationJs = function(){
    return path.join(androidProjectDir, "data", "src", "application.js")
}


let formatDateWithUnderscores = function() {
  let date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以要加1，并确保是两位数
  const day = String(date.getDate()).padStart(2, '0');
  // const hours = String(date.getHours()).padStart(2, '0');
  // const minutes = String(date.getMinutes()).padStart(2, '0');
  // const seconds = String(date.getSeconds()).padStart(2, '0');

  // return `${year}_${month}_${day}_${hours}_${minutes}_${seconds}`;
  return `${year}_${month}_${day}`;
}

let getTodayCachjson = function(){
	let cache = path.join(currentDir, "cache", `userCacheTmp${formatDateWithUnderscores()}.json`)
	return cache;
}


let delDir = function(sourceDir, isRemoveSourceDir){

    var delFile = function (dir) {
        if (!fs.existsSync(dir))
            return;
        var readDir = fs.readdirSync(dir);
        for (var i in readDir) {
            var fullPath = path.join(dir, readDir[i]);
            fs.statSync(fullPath).isDirectory() ? delFile(fullPath) : fs.unlinkSync(fullPath);
        }
    };
    var delDir1 = function (dir) {
        if (!fs.existsSync(dir))
            return;
        var readDir = fs.readdirSync(dir);
        if (readDir.length > 0) {
            for (var i in readDir) {
                var fullPath = path.join(dir, readDir[i]);
                delDir1(fullPath);
            }
            (dir !== sourceDir || isRemoveSourceDir) && fs.rmdirSync(dir);
        }
        else {
            (dir !== sourceDir || isRemoveSourceDir) && fs.rmdirSync(dir);
        }
    };
    delFile(sourceDir);
    delDir1(sourceDir);
}

let mkdirSync = function(dir){
	try {
        fs.mkdirSync(dir);
    }
    catch (e) {
        if ("EEXIST" !== e.code)
            console.log(e)
    }
}

// read file content to obj
let readAllFile = function(dir, obj, source){
	var stat = fs.statSync(dir);
    if (!stat.isDirectory()) {
        return;
    }
    var subpaths = fs.readdirSync(dir), subpath, size, md5, compressed, relative;
    for (var i = 0; i < subpaths.length; ++i) {
        if (subpaths[i][0] === '.') {
            continue;
        }
        subpath = path.join(dir, subpaths[i]);
        stat = fs.statSync(subpath);
        if (stat.isDirectory()) {
            readAllFile(subpath, obj, source);
        }
        else if (stat.isFile()) {
            // Size in Bytes
            allFileType[path.extname(subpath).toLowerCase()] = 1
            size = stat['size'];
            md5 = require("crypto").createHash('md5').update(fs.readFileSync(subpath)).digest('hex');
            compressed = path.extname(subpath).toLowerCase() === '.zip';
            relative = path.relative(source, subpath);
            relative = relative.replace(/\\/g, '/');
            relative = encodeURI(relative);
            obj[relative] = {
                'size': size,
                'md5': md5
            };
            if (compressed) {
                obj[relative].compressed = true;
            }
        }
    }
}

let getMainBundleIncludes = function () {
    return [
        "src",
        "assets/internal",
        "assets/main",
        "assets/resources",
    ];
};

let generalManifest = function(){
	let version =  userJsonData && userJsonData["version"] ? userJsonData["version"] :"1.0.0.0"
	let serverUrl = userJsonData && userJsonData["serverIP"] ? userJsonData["serverIP"] : "127.0.0.1/hotupdate/"
	// need add /
	if(serverUrl.slice(-1) != "/"){
		serverUrl += "/"
	}
	var manifest = {
        version: version,
        packageUrl: serverUrl,
        remoteManifestUrl: "",
        remoteVersionUrl: "",
        assets: {},
        searchPaths: [],
    };
    // push main version
    allVersion.push({main:version})
    if ("/" == serverUrl[serverUrl.length - 1]) {
        manifest.remoteManifestUrl = serverUrl + "manifest/project.manifest";
        manifest.remoteVersionUrl = serverUrl + "manifest/version.manifest";
    }
    else {
        manifest.remoteManifestUrl = serverUrl + "/manifest/project.manifest";
        manifest.remoteVersionUrl = serverUrl + "/manifest/version.manifest";
    }

    
    let manifestDir = getManifestDir().replace(/\\/g, "/")
    if (fs.existsSync(manifestDir)) {
        console.log("存在旧的，删除掉");
        delDir(manifestDir);
    }

    mkdirSync(manifestDir);

    var buildDir = path.join(androidProjectDir, "data");
    console.log("[buildDir]", buildDir)

    var mainIncludes = getMainBundleIncludes();
    for (var i = 0; i < mainIncludes.length; i++) {
        readAllFile(path.join(buildDir, mainIncludes[i]), manifest.assets, buildDir);
    }

    var projectManifestPath = path.join(manifestDir, "project.manifest");
    var versionManifestPath = path.join(manifestDir, "version.manifest");
    fs.writeFileSync(projectManifestPath, JSON.stringify(manifest));
    console.log("[Main] 主包写入成功")

    delete manifest.assets;
    delete manifest.searchPaths;
    fs.writeFileSync(versionManifestPath, JSON.stringify(manifest));

    var subBundles = []
    if(userJsonData["bundles"]){
    	subBundles = Object.keys(userJsonData["bundles"]);
    }
    if(subBundles.length <= 0){
    	console.log("[未发现子包]")
    }

    for (var i = 0; i < subBundles.length; i++) {
    	var key = subBundles[i];
    	let rPath = path.join(androidProjectDir,"data","assets",key)
    	if(fs.existsSync(rPath)){
    		allVersion.push({[key]:userJsonData.bundles[key].version})
	        manifest.version = userJsonData.bundles[key].version;
			console.log("[分包]" + key+"[version]"+manifest.version);
	        manifest.remoteVersionUrl = "";
	        manifest.remoteManifestUrl = "";
	        manifest.assets = {};
	        manifest.searchPaths = [];
	        if ("/" == serverUrl[serverUrl.length - 1]) {
	            manifest.remoteManifestUrl = serverUrl + ("manifest/" + key + "_project.manifest");
	            manifest.remoteVersionUrl = serverUrl + ("manifest/" + key + "_version.manifest");
	        }
	        else {
	            manifest.remoteManifestUrl = serverUrl + ("/manifest/" + key + "_project.manifest");
	            manifest.remoteVersionUrl = serverUrl + ("/manifest/" + key + "_version.manifest");
	        }
            let retPath = path.join(buildDir, "assets/" + key);
            console.log("[retPath]", retPath)
	        readAllFile(retPath, manifest.assets, buildDir);
	        projectManifestPath = path.join(manifestDir, key + "_project.manifest");
	        versionManifestPath = path.join(manifestDir, key + "_version.manifest");
	        fs.writeFileSync(projectManifestPath, JSON.stringify(manifest));
	        delete manifest.assets;
	        delete manifest.searchPaths;
	        fs.writeFileSync(versionManifestPath, JSON.stringify(manifest));
    	}   
    }

    console.log("[manifest] 生成结束")

}

let writeMainJs = function(){
	let lPath = path.join(currentDir, "cache", "main.js")
	if(!fs.existsSync(lPath)){
		console.log("[not found main.js] check it", lPath)
		return
	}
	let lct = fs.readFileSync(lPath, 'utf8')

	let lPath1 = path.join(androidProjectDir, "data", "main.js")
	if(!fs.existsSync(lPath1)){
		console.log("[not found 目标 main.js] check it", lPath1)
		return
	}
	fs.writeFileSync(lPath1, lct, "utf8")
	console.log("[writeMainJs] succ")
}

let writeSettingJs = function(){
	let stJsName = getSettingsJsFile()
	if(!fs.existsSync(stJsName)){
		console.log("[writeSettingJs] file not found", stJsName)
		return
	}
	let fct = JSON.parse(fs.readFileSync(stJsName,'utf8'))

    fct.splashScreen.totalTime = 0;
	fs.writeFileSync(stJsName, JSON.stringify(fct), 'utf8')
	console.log("setting.json[写入成功]")
}

let writeUserDataInfo = function(){
	let cache = getCachUserPath()
    if(!fs.existsSync(cache)){
        fs.writeFileSync(cache, JSON.stringify(userJsonData, null, 2), 'utf8')
        console.log("[cache 写入成功]", cache)
    }
	
}

let modifyAndroidAppName = function(){
    // var appIdName = "com.z9slots.game"
    // var appName = "z9slots"

    // if(contryTag == 0){
    //     appIdName = "com.z9slots.game"
    //     appName = "z9slots"
    // }else if(contryTag == 1){

    //     appIdName = "com.s1club.game"
    //     appName = "s1club"
    // }
    

    let appIdPath = path.join(androidNativeDir,"engine","android","app","build.gradle")
    if(fs.existsSync(appIdPath)){
        let gInfo = fs.readFileSync(appIdPath, 'utf8')
        let mgd = /applicationId[\s\S]{3,30}"/;
        let mtInfo = gInfo.match(new RegExp(mgd));
        if(mtInfo){
            // console.log(mtInfo[0])
            gInfo = gInfo.replace(mtInfo[0], `applicationId "${appIdNM}"`);
            fs.writeFileSync(appIdPath, gInfo, 'utf8')
            console.log("[APLICATIONID] modify ok")
        }
        // console.log(mtInfo)
    }else{
        console.log("[no build.gradle]", appIdPath)
    }

    // let appName = "Lucky cash slots"
    let appNamePath = path.join(androidProjectDir, "proj","res","values","strings.xml")
    if(fs.existsSync(appNamePath)){
        let sInfo = fs.readFileSync(appNamePath, 'utf8')
        let mgd = /<string[\s\S]{1,70}string>/
        let mtInfo = sInfo.match(new RegExp(mgd))
        if(mtInfo){
            sInfo = sInfo.replace(mtInfo[0], `<string name="app_name" translatable="false">${aName}</string>`)
            fs.writeFileSync(appNamePath, sInfo, 'utf8')
            console.log("[APPNAME] modify ok")
        }
        // console.log(sInfo)
    }else{
        console.log("[no strings.xml]", appNamePath)
    }
}

let modifyAndroidIconInfo = function(){
    let andCachePath = getAndCachePath()
    let bgPath = path.join(andCachePath, "bg.webp")
    let resPath = path.join(androidNativeDir, "engine", "android","res")
    if(fs.existsSync(bgPath)){
        let r1p = path.join(resPath, "drawable", "bg.webp")
        if(fs.existsSync(r1p)){
            fs.writeFileSync(r1p, fs.readFileSync(bgPath))
        }else{
            console.log("[not found] r1p", r1p)
        }
    }else{
        console.log("[not found] bgPath", bgPath)
    }

    let iconPath = path.join(andCachePath, "ic_launcher.png")
    if(fs.existsSync(iconPath)){
        let resPathArr = [
            "mipmap-hdpi","mipmap-mdpi","mipmap-xhdpi","mipmap-xxhdpi","mipmap-xxxhdpi"
        ]
        for (var i = 0; i < resPathArr.length; i++) {
            let r1 = path.join(resPath, resPathArr[i], "ic_launcher.png")
            if(fs.existsSync(r1)){
                fs.writeFileSync(r1, fs.readFileSync(iconPath))
            }else{
                console.log("[not found] r1", r1)
            }
        }
    }else{
        console.log("[not found] iconPath", iconPath)
    }
    
}

let modifyAplicationInfo = function(){
    let appCnt = fs.readFileSync(getApplicationJs(), "utf8")
    if(isZs){
        let matchCode = /debugMode[\s\S]{1,60}ERROR/
        let matchCnt = appCnt.match(new RegExp(matchCode))
        if(matchCnt){
            appCnt = appCnt.replace(matchCnt[0], `debugMode: false ? cc.DebugMode.INFO : cc.DebugMode.ERROR`)
            fs.writeFileSync(getApplicationJs(), appCnt, "utf8")
            console.log("[realse 模式] 修改成功")
        }
    }
}

let modifyDiffFile = function(){
    if(contryTag != 0){
        // 非巴西
        let fileDir = path.join(androidProjectDir,"data","assets")
        let bgFile = getDesFile(fileDir, /[\s\S]{1,30}50d94520-f398-4b46-b1b3-81e6fc935615[\s\S]{1,30}/)

        if(fs.existsSync(bgFile)){
            let srcDPath = path.join(getAndCachePath(), "gamebg.jpg")
            if(fs.existsSync(srcDPath)){
                fs.writeFileSync(bgFile, fs.readFileSync(srcDPath));

                console.log("[bg] 替换成功")
            }
        }else{
            console.log("not found bgFile")
        }
    }
    
}

var main = function(){
	console.log("[general manifest for android]")
	console.log("[Your Android Dir]", getManifestDir())
	userJsonData = readUserData()
	generalManifest()
	writeMainJs()

	console.log("[allVersion]", allVersion)
	// 写入setting.js
	writeSettingJs();

    // 修改包名和app 应用名
    modifyAndroidAppName()
    modifyAndroidIconInfo()

    // modifyAplicationInfo()

    // modifyDiffFile()
	// 记录下版本信息吧
	console.log(new Date().toLocaleString());
    if(contryTag == 0){
        console.log("[尼日]")
    }else if(contryTag == 1){
        console.log("[印度]")
    }
	writeUserDataInfo()
    // Lucky cash slots

    // exec(`explorer ${androidProjectDir}`)
	// console.log("[allFileType]", allFileType)
	// console.log(userJsonData)
	// delDir("E:\\tangligenFile\\writeContentToJson\\web-mobile")
	// mkdirSync(path.join(currentDir, "aaa"))
}

main();
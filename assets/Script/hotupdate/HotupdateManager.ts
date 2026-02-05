//     /**@description  当前资源管理器的状态*/
//     /**@description 当前资源管理器的名称 */
//     /**@description 当前资源管理器的实体 native.AssetsManager */
// /**
//  * @description 热更新组件
//  */
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Game, director, game, log, native, sys } from "cc";
// import { ExternalFun } from "../External/ExternalFun";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { HotUpdate } from "./Hotupdate";
import { JSB } from "cc/env";

class AssetsManager {

    constructor(name: string) {
        this.name = name;
    }

    /**@description  当前资源管理器的状态*/
    code: any = -1;
    /**@description 当前资源管理器的名称 */
    name: string = "";
    /**@description 当前资源管理器的实体 native.AssetsManager */
    manager: native.AssetsManager = null!;
}

const MAIN_PACK = "main";

/**
 * @description 热更新组件
 */
export class HotupdateManager {
        //实现单例
    //AudioPlay 这里没有实际的作用
    private static instance: HotupdateManager = null;

    public static getInstance(): HotupdateManager {
        if (!this.instance) {
            this.instance = new HotupdateManager();
        }
        return this.instance;
    }

    private onDownLoad = null;
    private static _instance: HotupdateManager = null!;
    public static Instance() { return this._instance || (this._instance = new HotupdateManager()); }
    private manifestRoot: string = `manifest/`;

    
    /**@description 本地存储热更新文件的路径 */
    private storagePath:Map<string,string> = new Map();
    /**@description 是否在热更新中或检测更新状态 */
    private updating = false;

    private _commonHotUpdateUrl = "";
    /**@description 通用的热更新地址，当在子游戏或大厅未指定热更新地址时，都统一使用服务器传回来的默认全局更新地址 */
    public get commonHotUpdateUrl(): string {
        if (this._commonHotUpdateUrl.length > 0) {
            return this._commonHotUpdateUrl;
        } else {
            return this.projectManifest.packageUrl as string;
        }
    }
    public set commonHotUpdateUrl(value){
        this._commonHotUpdateUrl = value;
    }

    /**@description 是否路过热更新 */
    public isSkipCheckUpdate = false;

    private _projectManifest: HotUpdate.Manifest | null = null;
    private get projectManifest(): HotUpdate.Manifest {
        if ( JSB && !this._projectManifest) {
            let content = native.fileUtils.getStringFromFile(this.hallProjectMainfest);
            try {
                this._projectManifest = JSON.parse(content);
            } catch (err) {
                this._projectManifest = null;
                log(`读取${this.hallProjectMainfest}失败`);
            }
        }
        return this._projectManifest as any;
    }

    /**@description 大厅本地的版本项目更新文件配置路径 */
    public get hallProjectMainfest() {
        return `${this.manifestRoot}project.manifest`;
    }
    /**@description 检测更新回调 */
    public checkCallback: Map<string, ((code: HotUpdate.Code, state: HotUpdate.State) => void)> = new Map;

    /**@description bundle版本信息 */
    public bundlesConfig: { [key: string]: HotUpdate.BundleConfig } = {};

    /**@description 资源管理器 */
    private assetsManagers: { [key: string]: AssetsManager } = {};

    public _hotUpdateUrls: { [key: string]: string } = {};
    /**@description 热更新地址，为了方便后面当只更新一个游戏，或cdn服务器 */
    //例如commonHotUpdateUrl:"http://hotlink.tpeternal.com:100/gamesrc/TeenPattiEternal";
    private getHotUpdateUrl(moduleName: string) {
        // if (CC_DEBUG) {
        //     return this.commonHotUpdateUrl;
        // } else {
        //     if (this._hotUpdateUrls[moduleName]) {
        //         return this._hotUpdateUrls[moduleName];
        //     } else {
        //         return this.commonHotUpdateUrl;
        //     }
        // }
        return this.commonHotUpdateUrl;
    }
    setDownState(callback){
        this.onDownLoad = callback
     }

    public getCurrentUpdateName(){
        // if(this.currentAssetsManager){
        //     return this.currentAssetsManager.name;
        // }
        // return ""
    }
    /**@description 当前热更新的资源管理器 */
    // private currentAssetsManager: AssetsManager = null!;

    /**@description 获取Bundle名 */
    public getBundleName(bundle: string) {
        return this.bundlesConfig[bundle];
    }

    /**@description 释放资源管理器，默认为Main 主包资源管理器 */
    public destroyAssetsManager(name: string = MAIN_PACK) {
        if (this.assetsManagers[name]) {
            log("destroyAssetsManager : " + name);
            // this.currentAssetsManager = <any>null;
            delete this.assetsManagers[name];
        }
    }

    /**@description 获取资源管理器，默认为hall 大厅的资源管理器 */
    public getAssetsManager(name: string = MAIN_PACK) {

        if (this.assetsManagers[name]) {
            log("[getAssetsManager] alreay get", name)
            return this.assetsManagers[name];
        } else {
            //初始化资源管理器
            log("[getAssetsManager] JSB", JSB);
            log("[getAssetsManager] name", name)
            if (JSB) {
                // this.storagePath = native.fileUtils.getWritablePath();
                this.storagePath[name] = ((native.fileUtils ? native.fileUtils.getWritablePath() : '/') + `remote-asset${name}/`);

                log(`Storage path for remote asset : ${this.storagePath[name]}`);
                this.assetsManagers[name] = new AssetsManager(name);
                this.assetsManagers[name].manager = new native.AssetsManager(name == MAIN_PACK ? `type.${MAIN_PACK}` : `type.${name}_`, this.storagePath[name], this.versionCompareHanle.bind(this));
                this.assetsManagers[name].manager["bundleName"] = name;
                // 设置下载并发量 自己修改的引擎代码 
                // 将包的热更新地址设置成动态的地址 manager to manifest
                // this.assetsManagers[name].manager.setHotUpdateUrl(this.getHotUpdateUrl(name)) ;
                this.assetsManagers[name].manager["setHotUpdateUrl"](this.getHotUpdateUrl(name))
                this.assetsManagers[name].manager.setVerifyCallback(function (path, asset) {
                    let compressed = asset.compressed;
                    let expectedMD5 = asset.md5;
                    let relativePath = asset.path;
                    let size = asset.size;
                    if (compressed) {
                        log(`Verification passed : ${relativePath}`);
                        return true;
                    }
                    else {
                        log(`Verification passed : ${relativePath} ( ${expectedMD5} )`);
                        return true;
                    }
                });
                log(`Hot update is ready , please check or directly update.`);
            }
            return this.assetsManagers[name];
        }
    }

    /**@description 判断是否需要重新尝试下载之前下载失败的文件 */
    private isTryDownloadFailedAssets(name = MAIN_PACK) {
        // let currentAssetsManager = this.getAssetsManager(name);
        // if (currentAssetsManager &&(
        //     currentAssetsManager.manager.getState() == HotUpdate.State.FAIL_TO_UPDATE as any||
        //     currentAssetsManager.code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
        //     currentAssetsManager.code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
        //     currentAssetsManager.code == HotUpdate.Code.ERROR_PARSE_MANIFEST)
        //     ) {
        //     return true;
        // }
        console.log("[isTryDownloadFailedAssets] false")
        return false;
    }

    /**@description 是否是预览或浏览器 */
    private get isBrowser( ){
        return sys.platform == sys.Platform.MOBILE_BROWSER || sys.platform == sys.Platform.DESKTOP_BROWSER || sys.isBrowser;
    }

    private isNeedUpdate( callback: (code: HotUpdate.Code, state: HotUpdate.State) => void ){
        if( this.isBrowser ){
            //预览及浏览器下，不需要有更新的操作
            log("this.isBrowser")
            this.updating = false;
            callback(HotUpdate.Code.ALREADY_UP_TO_DATE, HotUpdate.State.UP_TO_DATE);
            return false;
        }else{
            console.log("[isNeedUpdate] !!!!this.isBrowser")

            if( this.isSkipCheckUpdate ){
                log("跳过热更新，直接使用本地资源代码");
                this.updating = false;
                callback(HotUpdate.Code.ALREADY_UP_TO_DATE, HotUpdate.State.UP_TO_DATE);
            }
            return !this.isSkipCheckUpdate;
        }
    }

    /**@description 检测是否需要更新 */
    private _checkUpdate(callback: (code: HotUpdate.Code, state: native.AssetsManager.State) => void, name = MAIN_PACK) {
        console.log(`mainifestUrl :333`,this.isNeedUpdate(callback));

        if( this.isNeedUpdate(callback) ){
            console.log(`--checkUpdate--`);
            let currentAssetsManager = this.getAssetsManager(name);
            // if (this.updating) {
            //     log(`Checking or updating...`);
            //     callback(HotUpdate.Code.CHECKING, native.AssetsManager.State.UNCHECKED);
            //     return;
            // }
            // log("[_checkUpdate] this.currentAssetsManager.manager.getLocalManifest()", this.currentAssetsManager.manager.getLocalManifest())
            // log("[_checkUpdate] this.currentAssetsManager.manager.getLocalManifest().isLoaded()", this.currentAssetsManager.manager.getLocalManifest().isLoaded())
            if (!currentAssetsManager.manager.getLocalManifest() || !currentAssetsManager.manager.getLocalManifest().isLoaded()) {
                log(`Failed to load local manifest ....`);
                callback(HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST, native.AssetsManager.State.FAIL_TO_UPDATE);
                return;
            }
            // if (this.isTryDownloadFailedAssets(name)) {
            //     //已经更新失败，尝试获取更新下载失败的
            //     log(`之前下载资源未完全下载完成，请尝试重新下载`);
            //     callback(HotUpdate.Code.UPDATE_FAILED, native.AssetsManager.State.FAIL_TO_UPDATE);
            // } else {
                // no check
                console.log(`--开始下载--`);

                this.updating = true;
                this.checkCallback[name] = callback;
                currentAssetsManager.manager.setEventCallback(this.checkCb.bind(this));
                console.log(`--开始下载22--`);
                if(currentAssetsManager.manager.getLocalManifest()){
                    // log("[_checkUpdate][getRemoteManifest()]", this.currentAssetsManager.manager.getRemoteManifest().getManifestFileUrl())
                    console.log("[_checkUpdate][getLocalManifest()]", currentAssetsManager.manager.getLocalManifest().getManifestFileUrl())
                    console.log("[_checkUpdate][getPackageUrl()]", currentAssetsManager.manager.getLocalManifest().getPackageUrl())
                }else{
                    console.log("[_checkUpdate] not found getLocalManifest")
                }
                let hState = currentAssetsManager.manager.getState()
                console.log("[_checkUpdate] getState", hState);
                currentAssetsManager.manager.checkUpdate();
            // }
        }
    }

    downloadFailedAssets() {
        // if (this.currentAssetsManager) {
        //     this.currentAssetsManager.manager.downloadFailedAssets();
        // }
    }

    /**@description 检查主包是否需要更新 */
    private checkMainUpdate(callback: (code: HotUpdate.Code, state: HotUpdate.State) => void) {
        log("checkMainUpdate")

        if( this.isNeedUpdate(callback) ){
            log("checkMainUpdate1")

            let currentAssetsManager = this.getAssetsManager();
            log("checkMainUpdate",this.hallProjectMainfest)

            currentAssetsManager.manager.loadLocalManifest(this.hallProjectMainfest);
            log("[checkMainUpdate] getPackageUrl", currentAssetsManager.manager.getLocalManifest().getPackageUrl())

            let curV = GlobalUserItem.m_MainVersion;

            if(currentAssetsManager.manager.getLocalManifest()){
                curV = currentAssetsManager.manager.getLocalManifest().getVersion()
            }
            
            log("[tangligen][checkMainUpdate] curv", curV)
            GlobalUserItem.m_MainVersion = curV;

            this._checkUpdate(callback);
        }
    }

    /**
     * @description 检测更新
     * @param callback 回调
     * @param bundle bundle,如果不传，则为对主包的检测
     */
    checkUpdate(callback: (code: HotUpdate.Code, state: HotUpdate.State) => void,bundle?:string){
        if( typeof bundle == "string" ){
            log("checkUpdate1")
            this.checkBundleUpdate(bundle,callback);
        }else{
            log("checkUpdate2")

            this.checkMainUpdate(callback);
        }
    }

    /**
     * @description 获取bundlemanifest url
     * @param bundle bundle
     * @returns manifest url
     */
    private getBundleManifest(bundle:string): string {
        return `${this.manifestRoot}${bundle}_project.manifest`;
    }

    /**
     * @description 检测Bundle更新
     * @param bundle 子游戏名
     * @param callback 检测完成回调
     */
    private checkBundleUpdate(bundle: string, callback: (code: HotUpdate.Code, state: HotUpdate.State) => void) {
        console.log("checkBundleUpdate", bundle)

        if( this.isNeedUpdate(callback) ){
            console.log("checkBundleUpdate2")

            let currentAssetsManager = this.getAssetsManager(bundle);
            let manifestUrl = this.getBundleManifest(bundle);
            //先检测本地是否已经存在子游戏版本控制文件 
            if (native.fileUtils.isFileExist(manifestUrl)) {
                //存在版本控制文件 
                log("checkBundleUpdate3")

                let content = native.fileUtils.getStringFromFile(manifestUrl);
                log("checkBundleUpdate4 url", this.getHotUpdateUrl(currentAssetsManager.name))
                // android 修改引擎代码 
                // let nativeGameManifest = new native.Manifest(content, this.storagePath, this.getHotUpdateUrl(this.currentAssetsManager.name));
                let nativeGameManifest = new native.Manifest(content, this.storagePath[bundle]);
                if(nativeGameManifest["loadHotUpdateUrl"]){
                    nativeGameManifest["loadHotUpdateUrl"](this.getHotUpdateUrl(currentAssetsManager.name))
                }else{
                    log("[checkBundleUpdate] may be error not replace hot update url")
                }
                
                // log("[nativeGameManifest] look", typeof nativeGameManifest["setHotUpdateUrl"])
                // log("fsdfag",this.getHotUpdateUrl(this.currentAssetsManager.name));
                // let nativeGameManifest = new native.Manifest(content, this.storagePath);
                log(`--存在本地版本控制文件checkUpdate--`,);
                log(`mainifestUrl : ${manifestUrl}`);
                currentAssetsManager.manager.loadLocalManifest(nativeGameManifest, "");
                log("[retManifest] getVersionFileUrl", currentAssetsManager.manager.getLocalManifest().getVersionFileUrl())
                log("[retManifest] getManifestFileUrl", currentAssetsManager.manager.getLocalManifest().getManifestFileUrl())

                let currentVer = GlobalUserItem.m_HallVersion

                if(currentAssetsManager.manager.getLocalManifest()){
                    currentVer = currentAssetsManager.manager.getLocalManifest().getVersion()
                }
                log("[tangligen][checkBundleUpdate] currentVer", currentVer)
                
                GlobalUserItem.m_HallVersion = currentVer

                log(`mainifestUrl :111`);

                this._checkUpdate(callback, bundle);
                log(`mainifestUrl :111222`);

            } else {
                //不存在版本控制文件 ，生成一个初始版本
                // if (this.updating) {
                //     log(`Checking or updating...`);
                //     callback(HotUpdate.Code.CHECKING, HotUpdate.State.PREDOWNLOAD_VERSION);
                //     return;
                // }
                console.log("checkBundleUpdate5")

                let packageUrl = this.getHotUpdateUrl(bundle);
                let gameManifest = {
                    version: "1.0.0.0",
                    packageUrl: packageUrl,
                    remoteManifestUrl: `${packageUrl}${manifestUrl}`,
                    remoteVersionUrl: `${packageUrl}${this.manifestRoot}${bundle}_version.manifest`,
                    assets: {},
                    searchPaths: []
                };
                let gameManifestContent = JSON.stringify(gameManifest);
                 // android 修改引擎代码  todo
                // let nativeGameManifest = new native.Manifest(gameManifestContent, this.storagePath, this.getHotUpdateUrl(this.currentAssetsManager.name));
                let nativeGameManifest = new native.Manifest(gameManifestContent, this.storagePath[bundle]);
                if(nativeGameManifest["loadHotUpdateUrl"]){
                    log("checkBundleUpdate [loadHotUpdateUrl] succ")
                    nativeGameManifest["loadHotUpdateUrl"](this.getHotUpdateUrl(currentAssetsManager.name))
                }
                
                console.log(`--checkUpdate--`);
                console.log(`mainifest content : ${gameManifestContent}`);
                currentAssetsManager.manager.loadLocalManifest(nativeGameManifest, "");
                this._checkUpdate(callback, bundle);
            }
        }
    }
    // 3.8.2
    // enum class EventCode {
    //     ERROR_NO_LOCAL_MANIFEST,
    //     ERROR_DOWNLOAD_MANIFEST,
    //     ERROR_PARSE_MANIFEST,
    //     NEW_VERSION_FOUND,
    //     ALREADY_UP_TO_DATE,
    //     UPDATE_PROGRESSION,
    //     ASSET_UPDATED,
    //     ERROR_UPDATING,
    //     UPDATE_FINISHED,
    //     UPDATE_FAILED,
    //     ERROR_DECOMPRESS
    // };
    /**@description 检测更新 */
    private checkCb(event:native.EventAssetsManager) {

        let mng:native.AssetsManager = event.getAssetsManagerEx()
        //这里不能置空，下载manifest文件也会回调过来
        //this.checkCallback = null;
        //存储当前的状态，当下载版本文件失败时，state的状态与下载非版本文件是一样的状态
        // this.currentAssetsManager.code = event.getEventCode();
        let hotState = mng.getState()
        // log("[checkCb] hotState", hotState);
        // log(`checkCb event code : ${event.getEventCode()} state : ${this.currentAssetsManager.manager.getState()}`);
        console.log(`checkCb event code : ${event.getEventCode()} state : ${hotState}`);
        switch (event.getEventCode()) {
            case native.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
                log(`No local manifest file found, hot update skipped.`);
                break;
            case native.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:

                log(`Fail to download manifest file, hot update skipped333333`);
                break;

            case native.EventAssetsManager.ERROR_PARSE_MANIFEST:
                log(`Fail to download manifest file, hot update skipped2222222.`);
                break;
            case native.EventAssetsManager.ALREADY_UP_TO_DATE:
                log(`Already up to date with the latest remote version.`);
                break;
            case native.EventAssetsManager.NEW_VERSION_FOUND:
                log(`New version found, please try to update.`);
                break;
            default:
                return;
        }

        //this.currentAssetsManager.setEventCallback(null);
        this.updating = false;

        //如果正在下载更新文件，先下载更新文件比较完成后，再回调
        console.log("[HotupdateManager] [checkCb] this.currentAssetsManager.manager.getState()", mng.getState())
        // log("[HotupdateManager] [checkCb]1 this.checkCallback", this.checkCallback)
        let bName = mng["bundleName"];
        console.log("[checkCb] this bName", bName);
        if (this.checkCallback && this.checkCallback[bName] && mng.getState() != native.AssetsManager.State.DOWNLOADING_VERSION) {
            log("[checkCb] okkkkkkkkkkkkkkkkkkkkkk");
            this.checkCallback[bName](event.getEventCode(), mng.getState() as any);
            // this.checkCallback = null;
            // log("[HotupdateManager] [checkCb]2 this.checkCallback", this.checkCallback)
        }
    }

    /**@description 执行热更新*/
    hotUpdate(name:string = MAIN_PACK) {
        let currentAssetsManager = this.getAssetsManager(name)
        if (!currentAssetsManager) {
           console.log(`热更新管理器未初始化`);
            return;
        }
        console.log(`即将热更新模块为:${currentAssetsManager.name} , updating : ${this.updating}`);
        // if (!this.updating) {
            console.log(`执行更新 ${currentAssetsManager.name} `);
            currentAssetsManager.manager.setEventCallback(this.updateCb.bind(this));
            // download hotupdate file
            // hot update 地址
            console.log("[hotUpdate]1 getState", currentAssetsManager.manager.getState());
            if(currentAssetsManager.manager.getLocalManifest()){
                let vF = currentAssetsManager.manager.getLocalManifest().getVersionFileUrl()
                console.log("[hotUpdate] getVersionFileUrl", vF)

                let vF1 = currentAssetsManager.manager.getLocalManifest().getPackageUrl()
                console.log("[hotUpdate] getPackageUrl", vF1)
            }else{
                console.log("[hotUpdate] not found localmanifest")
            }
            let rmtMnf = currentAssetsManager.manager.getRemoteManifest()
            if(rmtMnf){
                console.log("[hotUpdate] rmtMnf.getVersion()", rmtMnf.getVersion())
                GlobalUserItem.m_HallNextVersion = rmtMnf.getVersion()
            }else{
                console.log("[hotUpdate] not found next version")
            }

            currentAssetsManager.manager.update();

            console.log("[hotUpdate]2 getState", currentAssetsManager.manager.getState());
        // }
    }

    /**@description 热更新回调 */
    private updateCb(event:native.EventAssetsManager) {
        var isUpdateFinished = false;
        var failed = false;
        let cManager:native.AssetsManager = event.getAssetsManagerEx()
        console.log(`--update cb code : ${event.getEventCode()} state : ${cManager.getState()}`);
        //存储当前的状态，当下载版本文件失败时，state的状态与下载非版本文件是一样的状态
        // this.currentAssetsManager.code = event.getEventCode();
        switch (event.getEventCode()) {
            case HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST:
                log(`No local manifest file found, hot update skipped.`);
                failed = true;
                break;
            case HotUpdate.Code.UPDATE_PROGRESSION:
                log(`[updateCb] bytes ${event.getDownloadedBytes()} / ${event.getTotalBytes()}`);
                log(`[updateCb] files ${event.getDownloadedFiles()} / ${event.getTotalFiles()}`);
                log(`percent : ${event.getPercent()}`);
                log(`percent by file : ${event.getPercentByFile()}`);
                var msg = event.getMessage();
                if (msg) {
                    log(`Updated file: ${msg}`);
                }
                break;
            case HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST:
            case HotUpdate.Code.ERROR_PARSE_MANIFEST:
                log(`Fail to download manifest file, hot update skipped1111.`);
                failed = true;
                break;
            case HotUpdate.Code.ALREADY_UP_TO_DATE:
                log(`Already up to date with the latest remote version.`);
                failed = true;
                break;
            case HotUpdate.Code.UPDATE_FINISHED:
                log(`Update finished. ${event.getMessage()}`);
                isUpdateFinished = true;
                break;
            case HotUpdate.Code.UPDATE_FAILED:
                log(`Update failed. ${event.getMessage()}`);
                this.updating = false;
                break;
            case HotUpdate.Code.ERROR_UPDATING:
                log(`Asset update error: ${event.getAssetId()} , ${event.getMessage()}`);
                break;
            case HotUpdate.Code.ERROR_DECOMPRESS:
                log(`${event.getMessage()}`);
                break;
            default:
                break;
        }
        if (failed) {
            cManager.setEventCallback(null as any);
            this.updating = false;
        }

        if (isUpdateFinished) {
            //下载完成,需要重新设置搜索路径，添加下载路径
            var searchPaths: string[] = native.fileUtils.getSearchPaths();
            var newPaths: string[] = cManager.getLocalManifest().getSearchPaths();
            log(JSON.stringify(newPaths));
            Array.prototype.unshift.apply(searchPaths, newPaths);

            //这里做一个搜索路径去重处理
            let obj : any = {};
            for (let i = 0; i < searchPaths.length; i++) {
                obj[searchPaths[i]] = true;
            }
            searchPaths = Object.keys(obj);
            sys.localStorage.setItem('HotUpdateSearchPaths', JSON.stringify(searchPaths));
            native.fileUtils.setSearchPaths(searchPaths);
        }

        let state = cManager.getState();
        let bdName = cManager["bundleName"]
        console.log("[updateCb] bdName", bdName)
        let currentAssetsManager = this.getAssetsManager(bdName)
        if (bdName == MAIN_PACK) {
            if (isUpdateFinished) {
                currentAssetsManager.manager.setEventCallback(null as any);
                //下载数量大于0，才有必要进入重启，在如下这种情况下，并不会发生下载
                //当只提升了版本号，而并未对代码进行修改时，此时的只下载了一个project.manifest文件，
                //不需要对游戏进行重启的操作
                if (event.getDownloadedFiles() > 0) {
                    game.restart()
                }
                //下载完成 删除资源管理器
                this.destroyAssetsManager(bdName);
            }
        } else {
            //子游戏更新
            if (isUpdateFinished) {
                console.log(`${bdName} 下载资源数 : ${event.getDownloadedFiles()}`)
                //下载完成 删除资源管理器
                this.destroyAssetsManager(bdName);
            }
        }

        let info : HotUpdate.DownLoadInfo = { 
            downloadedBytes : event.getDownloadedBytes(),
            totalBytes : event.getTotalBytes(),
            downloadedFiles : event.getDownloadedFiles(),
            totalFiles : event.getTotalFiles(),
            percent : event.getPercent(),
            percentByFile : event.getPercentByFile(),
            code : event.getEventCode(),
            state : state as any,
            needRestart : isUpdateFinished,
        };
        log("HOTUPDATE_DOWNLOADHOTUPDATE_DOWNLOAD");
        if (this.onDownLoad) {
            let name = currentAssetsManager ? currentAssetsManager.name:""
            this.onDownLoad(info, name)
        }
        // ExternalFun.getEventCenter().emit(HotUpdate.Event.HOTUPDATE_DOWNLOAD,info)

        log(`update cb  failed : ${failed}  , need restart : ${isUpdateFinished} , updating : ${this.updating}`);
    }

    public updateErrorFinish(code, state){
        // this.currentAssetsManager.manager.setEventCallback(null as any);
        // this.updating = false;

        // let info : HotUpdate.DownLoadInfo = { 
        //     downloadedBytes : 0,
        //     totalBytes : 0,
        //     downloadedFiles : 0,
        //     totalFiles : 0,
        //     percent : 0,
        //     percentByFile : 0,
        //     code : code,
        //     state : state as any,
        //     needRestart : true,
        // };
        // if (this.onDownLoad) {
        //     this.onDownLoad(info)
        // }
    }

    private versionCompareHanle(versionA: string, versionB: string) {
        log(`JS Custom Version Compare : version A is ${versionA} , version B is ${versionB}`);
        let vA = versionA.split('.');
        let vB = versionB.split('.');
        log(`version A ${vA} , version B ${vB}`);
        for (let i = 0; i < vA.length && i < vB.length; ++i) {
            let a = parseInt(vA[i]);
            let b = parseInt(vB[i]);
            if (a === b) {
                continue;
            }
            else {
                return a - b;
            }
        }
        if (vB.length > vA.length) {
            return -1;
        }
        return 0;
    }
}

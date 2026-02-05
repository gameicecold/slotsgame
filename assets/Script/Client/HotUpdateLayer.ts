/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { PublicDefine } from "../Model/PublicDefine";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { ExternalFun } from "../External/ExternalFun";
import { AudioPlay } from "../External/AudioPlay";
import { MultiPlatform } from "../External/MultiPlatform";
import { HotUpdate } from "../hotupdate/Hotupdate";
import { HotupdateManager } from "../hotupdate/HotupdateManager";
import { GlobalLanText } from "../../Script/Lan/GlobalLanText";
import { Asset, Component, Label, ProgressBar, _decorator, assetManager, game, log, native, sys, v3 } from "cc";
import { CONTRY_TAG } from "../Game/Common/CommonConst";

const { ccclass, property } = _decorator;
@ccclass
export class HotUpdateLayer extends Component {

    //  @property(Label)
    //  label: Label ;
    // @property(Button)
    // btnOk: Button = null;

    // @property(Button)
    // btnCancel: Button = null;

    // @property(Button)
    // btn_close: Button = null;

    @property(Asset)
    private manifestUrl: Asset = null;
    // manifestUrl: {
    //     type: Asset,
    //     default: null
    // },

    @property(Label)
    tip: Label = null;
    @property(ProgressBar)
    progressBar: ProgressBar = null;
    private hotupdateManeger = HotupdateManager.getInstance();

    private _storagePath = "";
    private versionCompareHandle = null;
    private _am = null;
    private _checkListener = null;
    private _updating = false;
    private _canRetry = true;
    private _updateListener = null;
    private _viewFrameSp = null;

    getHotUpdateMng(){
        return this.hotupdateManeger;
    }

    onLoad() {
        ExternalFun.getEventCenter().on(HotUpdate.Event.HOTUPDATE_DOWNLOAD, this.onDownload);
        this.hotupdateManeger.setDownState(this.onDownload.bind(this))
        if (!sys.isNative) {
            log("不是原生环境！");
            return;
        }
        if(PublicDefine.M_G_LAN_COUNTRY == CONTRY_TAG.INDIA){
            this.progressBar.node.position = v3(this.progressBar.node.position.x, -207, 0)
        }
    }
    onDownload(info: HotUpdate.DownLoadInfo, dName = "") {
        // if (CC_DEBUG) Log.d(JSON.stringify(info));
        log("[Main] onDownload code", info.code)
        log("onDownloadonDownload", info.percent);
        if(info.percent > 0){
            this.showRate(info.percent)
        }
        if (info.code == HotUpdate.Code.UPDATE_PROGRESSION) {
            this.progressBar.progress = info.percent == Number.NaN ? 0 : info.percent;
        } else if (info.code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
            this.progressBar.progress = 1;
        } else if (info.code == HotUpdate.Code.UPDATE_FINISHED) {
            // Manager.tips.show(String.format(i18n.alreadyRemoteVersion, this.updateName));
            // this.close();
            log("更新结束", info)
            // this.updateFinish()
            // 删除 manager
        } else if (info.code == HotUpdate.Code.UPDATE_FAILED ||
            info.code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_PARSE_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_UPDATING ||
            info.code == HotUpdate.Code.ERROR_DECOMPRESS) {

            log("更新失败", info)
            // Manager.tips.show(String.format(i18n.updateFaild, this.updateName));
            // this.close();
        }
    }
    updateFinish(){
        // log("[updateFinish] LastNewVersion", PublicDefine.LastNewVersion)
        // if(PublicDefine.LastNewVersion){
        //    sys.localStorage.setItem("old_localMainVersion", PublicDefine.LastNewVersion);
        //    PublicDefine.Version = PublicDefine.LastNewVersion;
        // }
    }
    setViewFrame(sp) {
        this._viewFrameSp = sp;
    }

    initPanel() {
        this.tip.string = "";
        this.progressBar.progress = 0;
    }

    removeHotPathRes() {
        // var _storagePath = ((native.fileUtils ? native.fileUtils.getWritablePath() : '/') + 'blackjack-remote-asset/');
        var _storagePath = ((native.fileUtils ? native.fileUtils.getWritablePath() : '/') + 'remote-asset/');
        
        if (native.fileUtils.isDirectoryExist(_storagePath)) {
            log("整包更新");
            native.fileUtils.removeDirectory(_storagePath);
        }
        else {
            log("no exit path:" + _storagePath);
        }
    }
    startCheck1() {
        let config = new HotUpdate.BundleConfig(
            "mainPack",
            'resources',
            true
        );
        // this.hotupdateManeger.bundlesConfig[this.curBundle.bundle] = config;

        let versionInfo = config;
        log("[startCheck1] versionInfo", versionInfo)
        this.checkUpdate(versionInfo);
    }

    private clearHotUpdateInfo(){
        // if(this.hotupdateManeger){
        //     // main
        //     this.hotupdateManeger.destroyAssetsManager()
        // }
    }

    /**@description 检测时候需要更新 */
    private checkUpdate(versionInfo: HotUpdate.BundleConfig) {
        let self = this;
        log(`检测更新信息:${versionInfo.name}(${versionInfo.bundle})`);

        ExternalFun.getEventCenter().off(HotUpdate.Event.HOTUPDATE_DOWNLOAD);
        let bundle
        bundle = undefined;
        log("checkUpdate")
        this.hotupdateManeger.checkUpdate((code, state:native.AssetsManager.State) => {

            log("[hotupdateManeger] checkUpdate code", code)
            log("[hotupdateManeger] state", state)
            if (code == HotUpdate.Code.NEW_VERSION_FOUND) {
                //有新版本
                // ExternalFun.getEventCenter().on(HotUpdate.Event.HOTUPDATE_DOWNLOAD, this.onDownload.bind(this), this);
                // already new
                if(state == native.AssetsManager.State.UP_TO_DATE){
                    log(`${versionInfo.name}[已经是最新版本了]`)
                    this.clearHotUpdateInfo()
                    ExternalFun.getEventCenter().emit("notFoundUpdate");
                }else{
                    // this.tip.string = ""
                    log(`检测到${versionInfo.name}(${versionInfo.bundle})有新的版本`);
                    this.hotupdateManeger.hotUpdate();
                }
                
                // if (delegate) delegate.onNewVersionFund(versionInfo, code, state);
            } else if (state == native.AssetsManager.State.FAIL_TO_UPDATE) {
                //尝试重新下载之前下载失败的文件
                // ExternalFun.getEventCenter().on(HotUpdate.Event.HOTUPDATE_DOWNLOAD, this.onDownload.bind(this), this);
                log(`正在尝试重新下载之前下载失败的资源`);
                this.clearHotUpdateInfo()
                ExternalFun.getEventCenter().emit("notFoundUpdate");
                // if (delegate) delegate.onDownloadFailed(versionInfo, code, state);
            } else if (code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
                this.clearHotUpdateInfo()
                log(`已经是最新版本`);
                ExternalFun.getEventCenter().emit("notFoundUpdate");
                // this.hotupdateManeger.updateCb()
                //已经是最新版本
                // this.isLoading = false;
                // if (delegate) delegate.onAreadyUpToData(versionInfo, code, state);
                
            } else if (code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
                code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
                code == HotUpdate.Code.ERROR_PARSE_MANIFEST) {
                log(`下载manifest文件失败`);
                
                // this.hotupdateManeger
                // todo 不去更新 相当于 热更成功
                //下载manifest文件失败
                // this.isLoading = false;
                // if (delegate) delegate.onDownloadManifestFailed(versionInfo, code, state);
                // 不需要更新
                this.clearHotUpdateInfo()
                ExternalFun.getEventCenter().emit("notFoundUpdate");
            } else if (code == HotUpdate.Code.CHECKING) {
                //当前正在检测更新
                log(`正在检测更新!!`);
                // if (delegate) delegate.onCheckingVersion(versionInfo, code, state);
            } else {
                // this.isLoading = false;
                // log(`检测更新当前状态 code : ${code} state : ${state}`);
                // if (delegate) delegate.onOtherReason(versionInfo, code, state);
            }
        }, bundle);
    }

    private downloader = null;
    private _apkPath = "";
    private _bonesTask: any;
    startCheck() {
        //var storagePath = native.fileUtils ? native.fileUtils.getWritablePath() : '/';
        var storagePath = MultiPlatform.getInstance().getDownloadPath();

        log('Storage path for remote asset : ' + storagePath);
        this._apkPath = storagePath + 'RolayTeenPatti.apk';

        //var web = "http://download.hs323.com/app/hs_hzmj-release.apk";
        //var web = "http://cdna.wolfmedia.in/RoyalTeenpatti/RoyalTeenPatti-RoyalTeenpatti_FX-2.0.6.apk";
        var web = "http://r.bigfun.io/bi32VZ";
        this.tip.string = GlobalLanText.getStr("hotUpdateLayer_string1")
        this.downloader = new native.Downloader();
        this.downloader.setOnTaskError(function (sender, errorCode, errorCodeInternal, errStr) {
            log("errorCode=" + errorCode);
            log("errorCodeInternal=" + errorCodeInternal);
            log("errStr=" + errStr);
            //this.downloader = null;
        }.bind(this));
        this.downloader.setOnTaskProgress(function (sender, bytesReceived, totalBytesReceived, totalBytesExpected) {
            // log("已下载完成大小="+bytesReceived);
            // log("总大小="+totalBytesReceived);
            // log("预期总大小="+totalBytesExpected);
            // var percent = totalBytesExpected ? totalBytesReceived * 100 / totalBytesExpected : 0;
            // log("percent:"+percent);
            // var lblDownload = find("Canvas/lblDownload");
            // var lblscript = lblDownload.getComponent(Label);
            // lblscript.string = "已经下载游戏"+ Math.floor(percent)+"%";

            log(`getDownloadedBytes/getTotalBytes:${bytesReceived}/${totalBytesExpected}`);
            let rate = totalBytesReceived / totalBytesExpected;
            var percent = totalBytesExpected ? (totalBytesReceived * 100 / totalBytesExpected).toFixed(1) : 0;
            this.tip.string = `${GlobalLanText.getStr("hotUpdateLayer_string2")}${percent}%`;
            this.progressBar.progress = rate;
        }.bind(this));
        this.downloader.setOnFileTaskSuccess(function (sender) {
            log("downLoad sucess!!!");
            //调用安装
            log("APK_Path", this._apkPath);
            MultiPlatform.getInstance().installClient(this._apkPath);
        }.bind(this));
        this._bonesTask = this.downloader.createDownloadFileTask(web, this._apkPath);
    }

    onTaskError() {

    }

    updateInit() {
        this._storagePath = ((native.fileUtils ? native.fileUtils.getWritablePath() : '/') + 'blackjack-remote-asset');
        log('Storage path for remote asset : ' + this._storagePath);

        // Setup your own version compare handler, versionA and B is versions in string
        // if the return value greater than 0, versionA is greater than B,
        // if the return value equals 0, versionA equals to B,
        // if the return value smaller than 0, versionA is smaller than B.
        this.versionCompareHandle = function (versionA, versionB) {
            log("JS Custom Version Compare: version A is " + versionA + ', version B is ' + versionB);
            var vA = versionA.split('.');
            var vB = versionB.split('.');
            for (var i = 0; i < vA.length; ++i) {
                var a = parseInt(vA[i]);
                var b = parseInt(vB[i] || 0);
                if (a == b) {


                    continue;
                }
                else {
                    return a - b;
                }
            }
            if (vB.length > vA.length) {
                return -1;
            }
            else {
                return 0;
            }
        };

        // Init with empty manifest url for testing custom manifest
        this._am = new native.AssetsManager('', this._storagePath, this.versionCompareHandle);
        log("-------------------------->", this._am);
        // if (!sys.ENABLE_GC_FOR_NATIVE_OBJECTS) {
        //     this._am.retain();
        // }
        // Setup the verification callback, but we don't have md5 check function yet, so only print some message
    //    this._am.setHotUpdateUrl(this.getHotUpdateUrl(name)) ;
        // Return true if the verification passed, otherwise return false
        this._am.setVerifyCallback(function (path, asset) {
            // When asset is compressed, we don't need to check its md5, because zip file have been deleted.
            var compressed = asset.compressed;
            // Retrieve the correct md5 value.
            var expectedMD5 = asset.md5;
            // asset.path is relative path and path is absolute.
            var relativePath = asset.path;
            // The size of asset file, but this value could be absent.
            var size = asset.size;
            if (compressed) {
                log("Verification passed : " + relativePath);
                return true;
            }
            else {
                log("Verification passed : " + relativePath + ' (' + expectedMD5 + ')');
                return true;
            }
        });
        log("Hot update is ready, please check or directly update.");

        if (sys.platform == sys.Platform.ANDROID) {
            // Some Android device may slow down the download process when concurrent tasks is too much.
            // The value may not be accurate, please do more test and find what's most suitable for your game.
            this._am.setMaxConcurrentTask(2);
            log("Max concurrent tasks count have been limited to 2");
        }
        this.checkForUpdate();
    }


    start() {
        log("HotUpdateLayer start");
        // this.btnOk.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        // this.btnCancel.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        // this.btn_close.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        //var shdow = this.node.getChildByName("layout").getComponent(Layout);
        //shdow.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        //屏幕适配
        //this.onSizeChanged(null);
        //Canvas.instance.node.on(Node.EventType.SIZE_CHANGED, this.onSizeChanged, this);

        // var nodeAction = this.node.getChildByName("nodeAction");
        // ExternalFun.openLayerAction(nodeAction, null);
    }

    //总的屏幕适配方法，对游戏场景及所有打开的窗口进行缩放
    private onSizeChanged(e: Event): void {
        log("屏幕大小改变，进行适配");

        // var dht: number = Canvas.instance.designResolution.height;
        // var ht: number = winSize.height;
        // var scale = 1;
        // // log(ht, dht)
        // var shdow = this.node.getChildByName("layout").getComponent(Layout);
        // if (ht < dht) {//实际屏幕偏扁时进行缩放
        //     scale = Math.floor(ht / dht * 10) / 10;
        //     shdow.node.scale = Math.ceil(dht / ht * 10) / 10 * 2;
        // }
        // else {

        //     shdow.node.scaleY = ht / dht;
        // }
        // this.node.scale = scale;

    }

    _onSceneLaunched() {

    }

    btnCallback(event) {
        var button = event.target;

        // if (button == this.btnOk.node) {
        //     this.hotUpdate();
        // }
        // else if ((button == this.btnCancel.node)) {
        //     AudioPlay.getInstance().playWindowSound(0);
        //     game.end();
        // }
        // else if ((button == this.btn_close.node)) {
        //     AudioPlay.getInstance().playWindowSound(0);
        //     this.node.removeFromParent();
        // }
        // else if ((button.name == "layout")) {
        //     AudioPlay.getInstance().playWindowSound(0);
        //     this.node.removeFromParent();
        // }
        log("btnCallback");

    }

    checkCb(event) {
        var hadUpdate = false;
        log('Code: ' + event.getEventCode());
        switch (event.getEventCode()) {
            case native.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
                log("No local manifest file found, hot update skipped");
                this.tip.string =  GlobalLanText.getStr("hotUpdateLayer_string3");
                break;
            case native.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
            case native.EventAssetsManager.ERROR_PARSE_MANIFEST:
                log("Fail to download manifest file, hot update skipped");
                this.tip.string = GlobalLanText.getStr("hotUpdateLayer_string4");
                break;
            case native.EventAssetsManager.ALREADY_UP_TO_DATE:
                log( "Already up to date with the latest remote version");
                this.tip.string =  GlobalLanText.getStr("hotUpdateLayer_string5");
                this._viewFrameSp.startLoading();
                break;
            case native.EventAssetsManager.NEW_VERSION_FOUND:
                log('New version found, please try to update.');
                this.tip.string = GlobalLanText.getStr("hotUpdateLayer_string6");
                //this.hotUpdate();
                hadUpdate = true;
                //通知界面显示更新提示
                //ExternalFun.getEventCenter().emit("MSG_CLIENT_UPDATA");
                //this.node.active = true;
                break;
            default:
                return;
        }

        // this._am.setEventCallback(null);
        // this._checkListener = null;
        // this._updating = false;
        this._am.setEventCallback(null);
        this._checkListener = null;
        this._updating = false;
        if (hadUpdate)
            this.hotUpdate1();
    }

    selectHotUpdate(onOk: Function = null, onCancel: Function = null) {
        log("startHotupdate");
        // var okBack = function(){
        //     this.updateInit();
        //     if(onOk){
        //         onOk();
        //     }
        // }.bind(this);
        // var cancelBack = function(){
        //     //ExternalFun.getTipLayer().hidTip();
        //     if(onCancel){
        //         onCancel();
        //     }
        // }.bind(this);
        // ExternalFun.getTipLayer().showTip("Whether to update",okBack,2,cancelBack);

    }

    updateCb(event) {
        var needRestart = false;
        var failed = false;

        switch (event.getEventCode()) {
            case native.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
                log('No local manifest file found, hot update skipped...');
                this.tip.string = 'No local manifest file found, hot update skipped...';
                failed = true;
                break;
            case native.EventAssetsManager.UPDATE_PROGRESSION:
                // log("ssssssssssssssssssss");
                // log("progress_");
                // log("getPercent:"+event.getPercent());
                // log(`getDownloadedBytes/getTotalBytes:${event.getDownloadedBytes()}/${event.getTotalBytes()}`);
                // log(`getDownloadedFiles/getTotalBytes:${event.getDownloadedFiles()}/${event.getTotalFiles()}`);
                let rate = event.getTotalBytes() == 0 ? 0 : event.getDownloadedBytes() / event.getTotalBytes();
                // this.tip.string = `${event.getDownloadedFiles()}/${event.getTotalFiles()}`;
                this.tip.string = `update:${Math.floor(rate * 100)}%`;
                this.progressBar.progress = rate;
                break;
            case native.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
            case native.EventAssetsManager.ERROR_PARSE_MANIFEST:
                log('Fail to download manifest file, hot update skipped.');
                this.tip.string = 'Fail to download manifest file, hot update skipped.';
                failed = true;
                break;
            case native.EventAssetsManager.ALREADY_UP_TO_DATE:
                log('Already up to date with the latest remote version.');
                this.tip.string = 'Already up to date with the latest remote version.'
                failed = true;
                break;
            case native.EventAssetsManager.UPDATE_FINISHED:
                log('Update finished. ' + event.getMessage());
                //this.tip.string = 'Update finished. '+ event.getMessage();
                needRestart = true;
                break;
            case native.EventAssetsManager.UPDATE_FAILED:
                log('Update failed. ' + event.getMessage());
                this.tip.string = GlobalLanText.getStr("hotUpdateLayer_string7") + event.getMessage();
                this._updating = false;
                this._canRetry = true;
                break;
            case native.EventAssetsManager.ERROR_UPDATING:
                log('Asset update error: ' + event.getAssetId() + ', ' + event.getMessage());
                this.tip.string = GlobalLanText.getStr("hotUpdateLayer_string8") + event.getAssetId() + ', ' + event.getMessage();
                break;
            case native.EventAssetsManager.ERROR_DECOMPRESS:
                log(event.getMessage());
                this.tip.string = GlobalLanText.getStr("hotUpdateLayer_string9") + event.getMessage();
                break;
            default:
                break;
        }

        if (failed) {
            GlobalUserItem.TDOnEvent("update_fail");
            this._am.setEventCallback(null);
            this._updateListener = null;
            this._updating = false;
        }

        if (needRestart) {
            log("restart");
            let differenceTime = (new Date().getTime() - GlobalUserItem.firstAPPTime.getTime()) / 1000
            var Interval = ExternalFun.CalculationTimeInterval(differenceTime);
            GlobalUserItem.TDOnEvent("update_loading_time", "time", Interval);
            GlobalUserItem.TDOnEvent("update_sucess");

            this._am.setEventCallback(null);
            this._updateListener = null;
            // Prepend the manifest's search path
            var searchPaths = native.fileUtils.getSearchPaths();
            var newPaths = this._am.getLocalManifest().getSearchPaths();
            log(JSON.stringify(newPaths));
            //Array.prototype.unshift(searchPaths, newPaths);
            Array.prototype.unshift.apply(searchPaths, newPaths);
            // This value will be retrieved and appended to the default search path during game startup,
            // please refer to samples/js-tests/main.js for detailed usage.
            // !!! Re-add the search paths in main.js is very important, otherwise, new scripts won't take effect.
            sys.localStorage.setItem('HotUpdateSearchPaths', JSON.stringify(searchPaths));
            native.fileUtils.setSearchPaths(searchPaths);

        //     audioEngine.stopAll();
            game.restart();
        }
    }
    showRate(percent) {
        // this.tip.string = `${event.getDownloadedFiles()}/${event.getTotalFiles()}`;
        
        // if(PublicDefine.MAIN_URL_IS_TEST){
        //     // test
        //     if(this.hotupdateManeger){
        //         let updateName = this.hotupdateManeger.getCurrentUpdateName();
        //         this.tip.string = `[${updateName}] update:${Math.floor(percent * 100)}%`;
        //     }else{
        //         this.tip.string = `update:${Math.floor(percent * 100)}%`;
        //     }
            
        // }else{
            if(this.tip){
                this.tip.string = `update:${Math.floor(percent * 100)}%`;
            }
            
        // }
        if(this.progressBar){
            this.progressBar.progress = percent;
        }   
    }
    retry() {
        if (!this._updating && this._canRetry) {
            this._canRetry = false;

            console.log('Retry failed Assets...');
            this._am.downloadFailedAssets();
        }
    }

    checkForUpdate() {
        log("start checking...");
        if (this._updating) {
            log('Checking or updating ...');
            return;
        }
        log("start checking1...");
        if (this._am.getState() == native.AssetsManager.State.UNINITED) {
            // this._am.loadLocalManifest(this.manifestUrl);
            // log(this.manifestUrl);
            // Resolve md5 url
            var url = this.manifestUrl.nativeUrl;
            log(url);
        //     if (loader.md5Pipe) {
        //         url = loader.md5Pipe.transformURL(url);
        //     }
            this._am.loadLocalManifest(url);
        }
        log("start checking2...");
        if (!this._am.getLocalManifest() || !this._am.getLocalManifest().isLoaded()) {
            log('Failed to load local manifest ...');
            return;
        }
        log("start checking3...");
        this._am.setEventCallback(this.checkCb.bind(this));
        log("start checking4...");
        this._am.checkUpdate();
        log("start checking5...");
        this._updating = true;
    }

    hotUpdate1() {
        log('hotUpdate ...', this._am, this._updating);
        // 使用 新的方式热更新
        // https://docs.cocos.com/creator/manual/zh/asset/pipeline-task.html
        if (this._am && !this._updating) {
            log("start hotUpdate...");
            this._am.setEventCallback(this.updateCb.bind(this));
            // Resolve md5 url
            var url = this.manifestUrl.nativeUrl;

        //     if (assetManager.loader.md5Pipe) {
        //         url = loader.md5Pipe.transformURL(url);
        //     }

            this._am.loadLocalManifest(url);
            this._am.update();
            this._updating = true;
        }
    }
}

import { _decorator, Component, instantiate, Label, log, Node, Prefab, sys, tween, UITransform, v3 } from 'cc';
import { HotUpdateLayer } from 'db://assets/Script/Client/HotUpdateLayer';
import { ExternalFun } from 'db://assets/Script/External/ExternalFun';
import { HotUpdate } from 'db://assets/Script/hotupdate/Hotupdate';
import { HotupdateManager } from 'db://assets/Script/hotupdate/HotupdateManager';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
import { HallHttpMgr } from '../External/HallHttpMgr';
import { BaseFrame } from 'db://assets/Script/BaseFrame';
const { ccclass, property } = _decorator;

const ENTER_GAME_KINDID = 119
@ccclass('FirstEnterLayer')
export class FirstEnterLayer extends Component {

    @property(Node)
    m_getBtn: Node = null;

    @property(Node)
    btn_close: Node = null;

    @property(Prefab)
    hotUpdatePre: Prefab = null;

    @property(Label)
    m_tgLb:Label = null;

    private gameHotupdate = HotupdateManager.getInstance();
    private hotUpdateLayer: Node = null;
    private m_isEnter = false
    start() {

        this.btn_close.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        this.m_getBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)

        this.hotUpdateLayer = instantiate(this.hotUpdatePre);
        this.node.addChild(this.hotUpdateLayer);
        this.hotUpdateLayer.active = false;

        ExternalFun.getEventCenter().on("COIN_ACTION_FINISH", this.onCoinAniFinish, this)

        tween(this.node)
        .delay(8)
        .call(()=>{
            this.onBtnCallBack({target:this.m_getBtn})
        })
        .start()

        this.m_tgLb.string = GlobalUserItem.getCurrentTagStr() + "50"
    }

    protected onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this)
    }
    onCoinAniFinish(){
        this.enterRoom1()
    }
    onBtnCallBack(event) {
        let tg = event.target;
        if (tg == this.btn_close) {
            // this.node.removeFromParent()
            // ExternalFun.getEventCenter().emit("RELOAD_GOLD");
            this.onBtnCallBack({target:this.m_getBtn})
            
        } else if (tg == this.m_getBtn) {
            // only once
            if(this.m_isEnter){
                return
            }
            this.m_isEnter = true
            let wdPos = v3(tg.parent.getComponent(UITransform).convertToWorldSpaceAR(tg.position))
            // this.node.removeFromParent()
            
            ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", { cash: GlobalUserItem.lUserScore, wordPos: wdPos })
            ExternalFun.getEventCenter().emit("RELOAD_GOLD");
        }
    }

    update(deltaTime: number) {

    }

    /**@description 检测子游戏更新 */
    private checkUpdate(versionInfo: HotUpdate.BundleConfig, callback) {
        let self = this;
        log(`检测更新信息:${versionInfo.name}(${versionInfo.bundle})`);

        ExternalFun.getEventCenter().off(HotUpdate.Event.HOTUPDATE_DOWNLOAD);
        let bundle = versionInfo.bundle
        this.gameHotupdate.checkUpdate((code, state) => {
            if (code == HotUpdate.Code.NEW_VERSION_FOUND) {
                //有新版本
                log("newver")
                log(`检测到${versionInfo.name}(${versionInfo.bundle})有新的版本`);
                this.gameHotupdate.setDownState(this.onHallDownload.bind(this))
                this.gameHotupdate.hotUpdate(bundle);

            } else if (state == HotUpdate.State.TRY_DOWNLOAD_FAILED_ASSETS) {
                log(`正在尝试重新下载之前下载失败的资源`);
            } else if (code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
                log("alreadynewver")
                log(`已经是最新版本`);
                if (callback) {
                    callback()
                }
            } else if (code == HotUpdate.Code.UPDATE_FINISHED) {
                // Manager.tips.show(String.format(i18n.alreadyRemoteVersion, this.updateName));
                // this.close();
                log("neversucceedd");
                // let localGameVersion = sys.localStorage.getItem("localGameVersion");
                // var localGameVersionCun = null
                // try {
                //     localGameVersionCun = JSON.parse(localGameVersion)
                //     localGameVersionCun[this._curwKindMask] = parseInt(GlobalUserItem.gameListVersion[this._curwKindMask].versionNumber)
                //     sys.localStorage.setItem("localGameVersion", JSON.stringify(localGameVersionCun))
                // } catch (e) {

                // }
                if (callback) {
                    callback()
                }
            } else if (code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
                code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
                code == HotUpdate.Code.ERROR_PARSE_MANIFEST) {
                log(`下载manifest文件失败`);
                // may be not found manifest
                if (callback) {
                    callback()
                }
            }
            else if (code == HotUpdate.Code.CHECKING) {
                //当前正在检测更新
                log(`正在检测更新!!`);
            } else {

            }
        }, bundle);
    }

    onHallDownload(info: HotUpdate.DownLoadInfo) {
        var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);

        // var hotupdateBg = button.getChildByName("updateBg")
        // hotupdateBg.active = true;
        // var hotupdateBgSp = hotupdateBg.getComponent("Sprite")
        // var light = hotupdateBg.getChildByName("light").getComponent("Sprite")

        if (info.code == HotUpdate.Code.UPDATE_PROGRESSION) {
            log("hotUpdateLayer333")

            this.hotUpdateLayer.active = true;

            log("onDownloadonDownload", info.percent);
            if (info.percent > 0) {
                hotUpdateLayer.showRate(info.percent)
            }
        } else if (info.code == HotUpdate.Code.ALREADY_UP_TO_DATE) {
            this.hotUpdateLayer.active = false;
            this.node.removeFromParent()
            this.enterRoom();
        } else if (info.code == HotUpdate.Code.UPDATE_FINISHED) {
            log("update finish", info)
            this.hotUpdateLayer.active = false;
            // this.updateSucceed();
            this.node.removeFromParent()
            this.enterRoom();
            // setTimeout(() => {
            //     if (this.isValid) {
            //         log("ffczsfd", this.isValid);
            //         this.hotUpdateLayer.active = false;
            //     } else {
            //         log("ffczsfdNo");
            //     }
            // }, 3000);
        } else if (info.code == HotUpdate.Code.UPDATE_FAILED ||
            info.code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_PARSE_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_UPDATING ||
            info.code == HotUpdate.Code.ERROR_DECOMPRESS) {
            log("[onHallDownload]更新失败 need check", info)
            this.hotUpdateLayer.active = false;
            this.node.removeFromParent()
            this.enterRoom();
            
            // ExternalFun.getTipLayer().showDoubleBut("update failed,try again!", () => {
            //     this.onClickPlay();
            // }, 2);
            // Manager.tips.show(String.format(i18n.updateFaild, this.updateName));
            // this.close();
        }
    }

    enterRoom1() {
        if (sys.isNative) {
            let kindID = ENTER_GAME_KINDID
            let gameName = ExternalFun.getGname(kindID);

            let config = new HotUpdate.BundleConfig(
                gameName,
                gameName,
                true
            );
            this.hotUpdateLayer.active = true;
            var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);
            hotUpdateLayer.showRate(0);

            let versionInfo = config;
            log("[enterRoom1] versionInfo", versionInfo)
            this.checkUpdate(versionInfo, () => {

                // this.hotUpdateLayer.active = false;
                this.enterRoom();
                this.node.removeFromParent();
            });
        } else {
            this.enterRoom();
            this.node.removeFromParent();
        }
    }

    enterRoom() {
        let enterKindid = ENTER_GAME_KINDID;
        let gList = GlobalUserItem.m_gameListInfo;
        let gameInfo = gList[0]
        log("[enterRoom] gList", gList)
        for (let index = 0; index < gList.length; index++) {
            if(gList[index].kindId == enterKindid){
                gameInfo = gList[index];
                break
            }
        }

        let kindId = gameInfo.kindId
        GlobalUserItem.nClientVersion = gameInfo.clientVersion
        GlobalUserItem.gameKindId = kindId;
        GlobalUserItem.curGameInfo = gameInfo;
        // 帮玩家开始一局
        GlobalUserItem.needStartGameOnce = true
        // todo
        // first game
        let tableInfo = gameInfo["roomls"]["conventional"][0]
        let roomLevel = tableInfo["roomLevel"]

        HallHttpMgr.getInstance().getGameServerInfo(kindId, roomLevel, (err, data) => {
            log("[gameIconCallBackNew] err", err)
            log("[gameIconCallBackNew] data", JSON.stringify(data))

            let rData = data["data"]
            if (rData["reconnectedState"]) {
                // todo  重连
                // 锁房间
                GlobalUserItem.dwCurEnterGameLevel = rData["serverLevel"];
                let hostAddr = rData["svrAddr"]
                let gamePort = rData["svrPort"]
                GlobalUserItem.gameServerAddr = hostAddr;
                GlobalUserItem.gameServerPort = gamePort;
                GlobalUserItem.H5ServerAddr = rData["h5ServerAddr"]
                BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);
            } else {
                let hostAddr = rData["svrAddr"]
                let gamePort = rData["svrPort"]
                GlobalUserItem.gameServerAddr = hostAddr;
                GlobalUserItem.gameServerPort = gamePort;
                // connect gameServer
                // todo 一些处理吧
                GlobalUserItem.H5ServerAddr = rData["h5ServerAddr"]
                BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);
            }
        })
    }

}



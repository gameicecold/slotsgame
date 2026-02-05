// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Node, Button, Prefab, instantiate, sp, v3, log, sys, UIOpacity, UITransform, Sprite } from 'cc';
const { ccclass, property } = _decorator;

import { BaseFrame } from "../../../../Script/BaseFrame";
import { HotUpdateLayer } from "../../../../Script/Client/HotUpdateLayer";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { TYPE_WINDOW_ACTION, WindowAction } from "../../../../Script/External/WindowAction";
import { HotUpdate } from "../../../../Script/hotupdate/Hotupdate";
import { HotupdateManager } from "../../../../Script/hotupdate/HotupdateManager";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { HallDataMgr } from "../External/HallDataMgr";
import { HallHttpMgr } from "../External/HallHttpMgr";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';

@ccclass('FirstGetShow')
export class FirstGetShow extends Component {
    @property(Node)
    cent: Node = null;
    @property(Button)
    btnGet: Button = null;
    @property(Button)
    btnPlay: Button = null;

    @property(Node)
    imgfirst1: Node = null;

    @property(Node)
    imgfirst2: Node = null;
    // @property(Button)
    // btnClose: Button = null;

    // @property(Animation)
    // aniOpen: Animation = null;

    // @property(Animation)
    // moveAni1: Animation = null;
    // @property(Animation)
    // moveAni2: Animation = null;
    // @property(Node)
    // shadowNode: Node = null;
    @property(Prefab)
    hotUpdatePre: Prefab = null;

    @property(Node)
    ani_box: Node = null;


    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        if (GlobalLanText.getLoadRemoteSwitch()) {
            this.initRemote()
        }
    }
    private hotUpdateLayer: Node = null;
    start() {
        this.addEvent();
        this.btnGet.node.active = true;
        this.btnPlay.node.active = false;
        // this.btnClose.interactable = false;
        // WindowAction.getInstance().playAction(this.cent,TYPE_WINDOW_ACTION.WINACTION_SCALE);
        this.hotUpdateLayer = instantiate(this.hotUpdatePre);
        this.node.addChild(this.hotUpdateLayer);
        this.hotUpdateLayer.active = false;
    }
    initRemote() {
        //骨骼
        let url_gift_box = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/gift_box/"
        let testFileName = "gift_box"
        let tNd = this.ani_box.getComponent(sp.Skeleton)
        ExternalFun.getInstance().loadRemoteSkeleton(url_gift_box, testFileName, tNd) //
        //图
        let url_firsthand = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/firsthand/"
        let url_1 = url_firsthand + "first_hand_title_1.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.imgfirst1.getComponent(Sprite))

        let url_2 = url_firsthand + "first_hand_title_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, this.imgfirst2.getComponent(Sprite))

        let url_3 = url_firsthand + "btn_get.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3, this.btnGet.node.getComponent(Sprite))

        let url_4 = url_firsthand + "btn_playnow.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4, this.btnPlay.node.getComponent(Sprite))

    }
    addEvent() {
        this.btnGet.node.on(Node.EventType.TOUCH_END, this.onClickGet, this);
        this.btnPlay.node.on(Node.EventType.TOUCH_END, this.onClickPlay, this);
        // this.btnClose.node.on(Node.EventType.TOUCH_END, this.onClickClose, this);
    }

    onClickGet() {

        // show action
        let aniBox = this.ani_box.getComponent(sp.Skeleton);
        aniBox.setAnimation(0, "newAnimation", false)
        let wdPos = v3(this.ani_box.parent.getComponent(UITransform).convertToWorldSpaceAR(this.ani_box.position))
        ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", { cash: GlobalUserItem.lUserScore, wordPos: wdPos })

        this.btnGet.node.active = false
        this.btnPlay.node.active = true;

        ExternalFun.getEventCenter().emit("RELOAD_GOLD");

        // this.aniOpen.play();
        // this.aniOpen.on("finished",function(){
        //     this.btnClose.interactable = true;
        //     HallDataMgr.getInstance().bHasOpenFRegister = true;
        //     ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
        // }.bind(this));
        // this.btnGet.node.active = false;
        // this.btnPlay.node.active = true;

        // this.moveAni1.play();
        // this.moveAni1.on("finished",()=>{
        //     this.moveAni2.play();

        // });
        // this.moveAni2.node.active = false;
        // this.shadowNode.getComponent(UIOpacity).opacity = 255;
        // this.shadowNode.runAction(sequence(fadeOut(0.3),callFunc(()=>{


        // },this,null)));

        // var move1 = moveTo(0.8,0,-540);
        // move1.easing(easeIn(2));
        // var move2 = moveTo(1,0,-810);
        // move2.easing(easeIn(2));
        // var seq = sequence(move1,callFunc(()=>{
        //     // this.moveAni1.node.getComponent(UIOpacity).opacity=100;
        //     this.moveAni1.node.runAction(fadeTo(0.5,20));

        //     this.moveAni2.node.active = true;
        //     this.moveAni2.node.getComponent(UIOpacity).opacity = 0;
        //     this.moveAni2.node.runAction(sequence(fadeIn(0.5),callFunc(()=>{
        //         this.moveAni2.play();
        //         this.moveAni2.on("finished",()=>{
        //             this.btnClose.interactable = true;
        //             // HallDataMgr.getInstance().bHasOpenFRegister = true;
        //             sys.localStorage.setItem("newAccount_"+GlobalUserItem.dwGameID,0);
        //             ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
        //             this.btnPlay.node.active = true;
        //         });
        //     },this,null)));
        // },this,null),move2);            



        // // var span = spawn(seq,fadeTo(0.4,5));
        // this.moveAni1.node.runAction(seq);

    }
    private gameHotupdate = HotupdateManager.getInstance();
    private _curwKindMask = 0;
    onClickPlay() {
        // todo
        log("[onClickPlay]")

        // var localGameVersion = sys.localStorage.getItem("localGameVersion");
        // if (!localGameVersion) {
        //     // log("ckhal2");
        //     localGameVersion = PublicDefine.GameVersion;
        //     if (localGameVersion.length > 0) {
        //         log("checkHallVersioncheckHallVersionxxx", JSON.stringify(localGameVersion))
        //         sys.localStorage.setItem("localGameVersion", JSON.stringify(localGameVersion))
        //     }
        // } else {
        //     try {
        //         localGameVersion = JSON.parse(localGameVersion)
        //     } catch (e) {

        //     }
        // }
        // todo no tp
        this.node.removeFromParent()
        return

        if (sys.isNative) {
            // default to tp
            let kindID = 101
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
            log("versionInfo", versionInfo)
            this.checkUpdate(versionInfo, () => {

                // this.hotUpdateLayer.active = false;
                this.enterRoom();
                this.node.removeFromParent();
            });
            // check update 


            // let wKindMask = PublicDefine.wKindMask_TeenPatti;
            // this._curwKindMask = wKindMask;
            // if (GlobalUserItem.gameListVersion.length > 0) {
            //     log("ckhal6");
            //     var num = 0;
            //     var versionNumber = parseInt(GlobalUserItem.gameListVersion[wKindMask].versionNumber);
            //     if(GlobalUserItem.gameListVersion[wKindMask]){
            //         num = versionNumber;
            //     }else{
            //         num = 0;
            //     }
            //     log("zfa1=",versionNumber);
            //     log("zfa2=",localGameVersion[wKindMask]);
            //     if (localGameVersion[wKindMask] < num) {
            //         this.hotUpdateLayer.active = true;
            //         var hotUpdateLayer: HotUpdateLayer = this.hotUpdateLayer.getComponent(HotUpdateLayer);
            //         hotUpdateLayer.showRate(0);
            //         let gameName = ExternalFun.getGname(wKindMask);
            //         let config = new HotUpdate.BundleConfig(
            //             gameName,
            //             gameName,
            //             true
            //         );
            //         let versionInfo = config;
            //         log("versionInfo", versionInfo)

            //         this.checkUpdate(versionInfo, ()=> {
            //             // this.hotUpdateLayer.active = false;
            //             this.enterRoom();
            //             this.node.removeFromParent();
            //         });
            //         } else {
            //             this.enterRoom();
            //             this.node.removeFromParent();
            //         }
            //     } else {
            //         this.enterRoom();
            //         this.node.removeFromParent();
            //     }


        } else {
            this.enterRoom();
            this.node.removeFromParent();
        }
    }



    enterRoom() {
        // todo
        let gList = GlobalUserItem.m_gameListInfo;
        log("[enterRoom] gList", gList)
        let noteStr = "TeenPatti"
        let gameInfo = null
        for (let index = 0; index < gList.length; index++) {
            if (noteStr == gList[index].note) {
                gameInfo = gList[index];
                break
            }
        }
        // not found use 1
        if (!gameInfo) {
            gameInfo = gList[0];
        }
        log("[enterRoom] gameInfo", gameInfo)

        let kindId = gameInfo.kindId
        GlobalUserItem.nClientVersion = gameInfo.clientVersion
        GlobalUserItem.gameKindId = kindId;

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


        // var info = null;
        // var list = GlobalUserItem.getRoomListByKindID(PublicDefine.wKingID_TeenPatti, false);
        // if (list.length == 0) return null;
        // for(let i=0;i<list.length;i++){
        //     var curInfo = list[i];
        //     if(curInfo.lCellScore == 1){
        //         info = curInfo;
        //         break;
        //     }
        // }
        // //找不到1分场 则找最小的
        // if(!info){
        //     info = GlobalUserItem.getMinRoomByKindID(PublicDefine.wKingID_TeenPatti);
        // }
        // // var info = GlobalUserItem.getMinRoomByKindID(PublicDefine.wKingID_TeenPatti);
        // GlobalUserItem.nCurrentKindID = info.dwKindID;
        // GlobalUserItem.nCurrentServerLevel = info.wServerLevel;
        // GlobalUserItem.nCurrentServerID = info.wServerID;
        // GlobalUserItem.nCurrentServerType= info.wServerType;
        // GameFrameEngine.getInstance().sendLoginRoom(info);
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
                this.gameHotupdate.hotUpdate();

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
                let localGameVersion = sys.localStorage.getItem("localGameVersion");
                var localGameVersionCun = null
                try {
                    localGameVersionCun = JSON.parse(localGameVersion)
                    localGameVersionCun[this._curwKindMask] = parseInt(GlobalUserItem.gameListVersion[this._curwKindMask].versionNumber)
                    sys.localStorage.setItem("localGameVersion", JSON.stringify(localGameVersionCun))
                } catch (e) {

                }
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
        } else if (info.code == HotUpdate.Code.UPDATE_FINISHED) {
            log("update finish", info)
            // this.hotUpdateLayer.active = false;
            this.updateSucceed();
            this.enterRoom();
            setTimeout(() => {
                if (this.isValid) {
                    log("ffczsfd", this.isValid);
                    this.hotUpdateLayer.active = false;
                } else {
                    log("ffczsfdNo");
                }
            }, 3000);
        } else if (info.code == HotUpdate.Code.UPDATE_FAILED ||
            info.code == HotUpdate.Code.ERROR_NO_LOCAL_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_DOWNLOAD_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_PARSE_MANIFEST ||
            info.code == HotUpdate.Code.ERROR_UPDATING ||
            info.code == HotUpdate.Code.ERROR_DECOMPRESS) {
            log("更新失败", info)
            ExternalFun.getTipLayer().showDoubleBut("update failed,try again!", () => {
                this.onClickPlay();
            }, 2);
            // Manager.tips.show(String.format(i18n.updateFaild, this.updateName));
            // this.close();
        }
    }
    updateSucceed() {
        var versionNumber = parseInt(GlobalUserItem.gameListVersion[this._curwKindMask].versionNumber);
        var localGameVersion = sys.localStorage.getItem("localGameVersion");
        if (!localGameVersion) {
            localGameVersion = PublicDefine.GameVersion
        } else {
            try {
                localGameVersion = JSON.parse(localGameVersion)
            } catch (e) {
            }
        }
        localGameVersion[this._curwKindMask] = versionNumber
        sys.localStorage.setItem("localGameVersion", JSON.stringify(localGameVersion));
        // ExternalFun.getToastLayer().showToast(1.5,"update success");
    }

    onClickClose() {
        // if(!this.btnClose.interactable){
        //     return;
        // }
        this.onClickPlay();
    }
    // update (dt) {}
}

// // import { GameDataManager, INTERACT_TYPE } from "./ThreeMadnessGameDataManager";

import { _decorator, Component, log, Node, Sprite, Toggle } from 'cc';
const { ccclass, property } = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import WindowManager from "../../../../Script/Model/WindowManager";
// import { GameDataManager, INTERACT_TYPE } from "./ThreeMadnessGameDataManager";
export enum INTERACT_TYPE{
    INTERACT_EMOJI = 1,
    INTERACT_QUICKWORD = 2,
    INTERACT_FLYANI = 3,
}

@ccclass('FlyAniWindow')
export class FlyAniWindow extends Component {

    @property(Node)
    content: Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    private _pos = null;
    public set localPos(pos: number) {
        this._pos = pos;
    }
    public get localPos() {
        return this._pos;
    }
    public wUserID: number = 0;
    start() {
        // GlobalUserItem.TDOnEvent("props_gift_open", ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
        this.init();
    }

    init() {
        for (var i = 0; i < this.content.children.length; i++) {
            var pre = this.content.children[i];
            var icon = pre.getChildByName("icon").getComponent(Sprite);
            icon.spriteFrame = ExternalFun.ResourceSp.getGiftFrame(i + 1);
            // node.x = (i % 3) * node.width;
            // node.y = -Math.floor(i / 3) * node.height;
            pre.name = "" + (i + 1);
            //pre.on(Node.EventType.TOUCH_END, this.onFlyAniSend, this);
            var toggle = pre.getComponent(Toggle);
            if (toggle) {
                var checkEventHandler = new Component.EventHandler();
                checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
                checkEventHandler.component = "FlyAniWindow";
                checkEventHandler.handler = "onFlyAniSend";
                checkEventHandler.customEventData = "";
                toggle.checkEvents.push(checkEventHandler);
            }
        }
    }
    setFlyNodePos(pos){
        if (pos.x < 0 ) {
            pos.x += 200
        } else if (pos.x > 0){
            pos.x -= 200
        }
        this.node.getChildByName("content").getChildByName("tanchuang_bg").setPosition(pos.x,pos.y)
    }
    onFlyAniSend(event) {
        log("click onFlyAniSend");
        var pos = this.localPos;
        var gameDataManger = SceneManager.getInstance().currGameSceneScript.gameDataManager;
        var chairID;
        var userInfo;
        var targetUserID;
        // if (!gameDataManger) {
        //     //teenpatti的写法
        //     gameDataManger = GameDataManager;
        //     chairID = gameDataManger.switchToServerChair(pos);
        //     userInfo = gameDataManger.instance.UserInfo;
        //     for (var i in userInfo) {
        //         if (userInfo[i] && userInfo[i].wChairID == chairID) {
        //             targetUserID = userInfo[i].dwUserID;
        //         }
        //     }
        // } else {
        //     if (gameDataManger.kindID == PublicDefine.wKingID_AndarBahar || gameDataManger.kindID == PublicDefine.wKingID_TPWar || gameDataManger.kindID == PublicDefine.wKingID_TexasCowboy) {
        //         targetUserID = this.wUserID;
        //     } else {
        //         chairID = gameDataManger.switchToServerChair(pos);
        //         userInfo = gameDataManger.UserInfo;
        //         for (var i in userInfo) {
        //             if (userInfo[i] && userInfo[i].wChairID == chairID) {
        //                 targetUserID = userInfo[i].dwUserID;
        //             }
        //         }
        //     }

        // }
        if (gameDataManger.kindID == PublicDefine.wKingID_AndarBahar || gameDataManger.kindID == PublicDefine.wKingID_TPWar || gameDataManger.kindID == PublicDefine.wKingID_TexasCowboy) {
            targetUserID = this.wUserID;
        } else {
            chairID = gameDataManger.switchToServerChair(pos);
            userInfo = gameDataManger.UserInfo;
            for (var i in userInfo) {
                if (userInfo[i] && userInfo[i].wChairID == chairID) {
                    targetUserID = userInfo[i].dwUserID;
                }
            }
        }


        var type = INTERACT_TYPE.INTERACT_FLYANI;
        var num = Number(event.node.name)
        var index = type * 1000 + num;
        GameFrameEngine.getInstance().sendUserExpression(index, targetUserID);
        WindowManager.instance.closeWindow(this.node);
        AudioPlay.getInstance().playWindowSound(2);
    }

    onClickFlyAniSend(event) {
        log("onClickFlyAniSend");
        var pos = this.localPos;
        var gameDataManger = SceneManager.getInstance().currGameSceneScript.gameDataManager;
        var chairID = gameDataManger.switchToServerChair(pos);
        var userInfo = gameDataManger.instance.UserInfo;
        var targetUserID;
        for (var i in userInfo) {
            if (userInfo[i] && userInfo[i].wChairID == chairID) {
                targetUserID = userInfo[i].dwUserID;
            }
        }
        var type = INTERACT_TYPE.INTERACT_FLYANI;
        var num = 0;
        var index = type * 1000 + num;
        GameFrameEngine.getInstance().sendUserExpression(index, targetUserID);
        WindowManager.instance.closeWindow(this.node);
    }

    onClickClose() {
        WindowManager.instance.closeWindow(this.node);
    }

    // update (dt) {}
}

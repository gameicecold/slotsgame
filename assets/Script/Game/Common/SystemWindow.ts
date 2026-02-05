import { GameFrameEngine } from "../../Model/GameFrameEngine";
import { PublicDefine } from "../../Model/PublicDefine";
import WindowManager from "../../Model/WindowManager";
import SceneManager from "../../Model/SceneManager";
import { SceneConst } from "../../Model/SceneConst";
import { MultiPlatform } from "../../External/MultiPlatform";
import { GlobalTips } from "../../External/GlobalTips";
import { GlobalUserItem } from "../../Model/GlobalUserItem";
import { ExternalFun } from "../../External/ExternalFun";
import { AudioPlay } from "../../External/AudioPlay";
import { GlobalLanText } from "../../Lan/GlobalLanText";
import { Button, Component, Label, _decorator, log, Node, Sprite } from "cc";

const { ccclass, property } = _decorator;

@ccclass("SystemWindow")
export default class SystemWindow extends Component {

    @property(Node)
    imgbg: Node = null;
    @property(Node)
    imgTitle: Node = null;
    @property(Label)
    systemTxt: Label = null;
    @property(Node)
    btnOk: Node = null;
    @property(Button)
    btnCancel: Button = null;

    start() {

        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        // if (GameFrameEngine.getInstance().GetMeUserItem().cbUserStatus == PublicDefine.US_PLAYING)
        //     this.systemTxt.string = "现在退出游戏会由系统托管代打哟，输了可不能怪他哦!";
        // // this.systemTxt.string = "游戏中无法退出!";
        // else
        //     this.systemTxt.string = "您确定要退出么?"
        // this.btnOk.node.on(Node.EventType.TOUCH_END, this.onOk, this);
        // this.btnCancel.node.on(Node.EventType.TOUCH_END, this.onCancel, this);
       // if ("" == this.systemTxt.string)
            this.setContent(null, null, "");
      //  else {
       //     this.setContent(null, null, this.systemTxt.string);
       // }
    }

    initRemote(){
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"

        let url_0 = url_commonnew + "common_bg_3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,this.imgbg.getComponent(Sprite))

        let url_1 = url_commonnew + "tips.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgTitle.getComponent(Sprite))

        let url_2 = url_commonnew + "btn_cancel.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.btnCancel.node.getChildByName("Background").getComponent(Sprite))
        
       // let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
   }

    private onOk(e): void {
        // GameFrameEngine.getInstance().StandUp(1);
        // GameFrameEngine.getInstance().StandUp();
    }

    private onCancel(e): void {
        // WindowManager.instance.closeWindow(this.node);
    }

    public setContent(funcOK: Function = null, funcCancel: Function = null, str: string = "",): void {
        this.systemTxt.string = str;
        if ("" == str) {
            log("setContent", GameFrameEngine.getInstance().GetMeUserItem().cbUserStatus)
            log("setContent", GameFrameEngine.getInstance().GetMeUserItem().cbUserStatus == PublicDefine.US_PLAYING)
            if (GameFrameEngine.getInstance().GetMeUserItem().cbUserStatus == PublicDefine.US_PLAYING) {
                // this.systemTxt.string = "现在退出游戏会由系统托管代打哟，输了可不能怪他哦!";
                if (GameFrameEngine.getInstance()._kindID == PublicDefine.wKingID_AndarBahar) {
                    this.systemTxt.string = GlobalLanText.getStr("systenWindow_str1") //GlobalTips.TIPS_InGame_EXIT;
                } else {
                    this.systemTxt.string =GlobalLanText.getStr("systenWindow_str2") // GlobalTips.TIPS_HundredInGame_EXIT;

                }
                GlobalUserItem.TDOnEvent(ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID) + "_leave_open")
            }
            else {
                //this.systemTxt.string = "您确定要退出么?"
                // this.systemTxt.string = GlobalTips.TIPS_RUMMY_EXIT;
                if (funcOK) {
                    funcOK.apply(null);
                }
                else {
                    GameFrameEngine.getInstance().StandUp(1);
                }
                WindowManager.instance.closeWindow(this.node);
                MultiPlatform.getUMEvent().UMAppEvent("ExitRoom");
                /////////////////////现在只有站起状态 离开和站起都发这个 所以手动离开 等服务器添加新状态了
                //GameFrameEngine.getInstance().setViewFrame(null);
                // SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE);
            }

        }
        this.btnOk.on(Node.EventType.TOUCH_END, this.okEvent, this);

        this.btnCancel.node.on(Node.EventType.TOUCH_END, () => {
            log("[SystemWindow] cancel")
            AudioPlay.getInstance().playWindowSound(2);

            if (funcCancel) {
                funcCancel.apply(null);
            }
            else {
                WindowManager.instance.closeWindow(this.node);
            }

        }, this);
    }

    public okEvent() {
        log("[SystemWindow] ok funcOK")
        GlobalUserItem.TDOnEvent(ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID) + "_leave_ok_click")
        GameFrameEngine.getInstance().StandUp(1);
        AudioPlay.getInstance().playWindowSound(1);
        WindowManager.instance.closeWindow(this.node);
        MultiPlatform.getUMEvent().UMAppEvent("ExitRoom");
        /////////////////////现在只有站起状态 离开和站起都发这个 所以手动离开 等服务器添加新状态了
        //GameFrameEngine.getInstance().setViewFrame(null);
        // SceneManager.getInstance().runScene(SceneConst.MAIN_SCENE);
    }
}

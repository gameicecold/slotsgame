import { _decorator, Component, Node, Button, Label, log, sys } from 'cc';
const {ccclass, property} = _decorator;

import { MultiPlatform } from "../../../../../Script/External/MultiPlatform";
import { GlobalUserItem, LogonInfo } from "../../../../../Script/Model/GlobalUserItem";
import { HallDataMgr } from "../../External/HallDataMgr";

@ccclass('AccountBlind')

export class AccountBlind extends Component {

    @property(Node)
    visitorLayer: Node = null;
    @property(Node)
    loginLayer: Node = null;
    @property(Node)
    bpackNode: Node = null;
    @property(Node)
    eblayer: Node = null;
    @property(Node)
    moBindsend: Node = null;

    @property(Button)
    butBind_email: Button = null;
    @property(Button)
    butBind_mobile: Button = null;
    @property(Button)
    butBind_FB: Button = null;

    @property(Button)
    butCloseEmail: Button = null;
    @property(Button)
    butCloseMobile: Button = null;

    @property(Button)
    butbindmobile: Button = null;
    @property(Button)
    butbindemail: Button = null;

    @property(Node)
    bpackmobileNode: Node = null;
    @property(Node)
    bpackFBNode: Node = null;
    @property(Label)
    lbMobile: Label = null;
    @property(Label)
    lbFB: Label = null;
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}

    start () {
        this.addEvent();
    }

    addEvent(){
        this.butBind_email.node.on(Node.EventType.TOUCH_END, this.onClickEmail, this);
        this.butBind_mobile.node.on(Node.EventType.TOUCH_END, this.onClickMobile, this);
        this.butBind_FB.node.on(Node.EventType.TOUCH_END, this.onClickFB, this);
        this.butCloseEmail.node.on(Node.EventType.TOUCH_END, this.onClickCloseEmail, this);
        this.butCloseMobile.node.on(Node.EventType.TOUCH_END, this.onClickCloseMobile, this);

        this.butbindmobile.node.on(Node.EventType.TOUCH_END, this.onClickBindMobile, this);
        // this.butbindemail.node.on(Node.EventType.TOUCH_END, this.onClickBindEmail, this);
    }
    
    onEnable(){
        this.initAccount();
    }

    initAccount(){
        log("efweswd");
        // this.loginLayer.active = false;
        // this.bpackmobileNode.active = false;
        // this.bpackFBNode.active = false;
        this.bpackNode.active = true;
        this.bpackmobileNode.active = false;
        this.bpackFBNode.active = false;
        this.lbMobile.node.active = false;
        this.lbFB.node.active = false;
        
        var ClientUserInfo = HallDataMgr.getInstance().ClientUserInfo;
        if(ClientUserInfo){
            if(LogonInfo.cbBindMobile){
                this.bpackmobileNode.active = true;
            }else{
                this.lbMobile.node.active = true;
                this.lbMobile.string = GlobalUserItem.szMobile;
            }
            // if(ClientUserInfo.MobilePhone){
            //     this.lbMobile.node.active = true;
            //     this.lbMobile.string = GlobalUserItem.szMobile;
            // }else{
            //     this.bpackmobileNode.active = true;
            // }
            if(ClientUserInfo.uuid){
                this.lbFB.node.active = true;
            }else{
                this.bpackFBNode.active = true;
            }
        }
    }

    onClickEmail(){
        log("ddseeg1");
        this.eblayer.active = true;
    }

    onClickMobile(){
        log("ddseeg2");
        this.moBindsend.active = true;
        
    }

    onClickFB(){
        log("ddseeg");
        if (sys.isNative) {
            //微信登陆
            GlobalUserItem.isGetAuth = true;
            //MultiPlatform.getInstance().FacebookLogin();
            MultiPlatform.getInstance().FBLogin_BigFun();
         }
    }

    onClickCloseEmail(){
        this.eblayer.active = false;
    }
    onClickCloseMobile(){
        this.moBindsend.active = false;
    }

    onClickBindEmail(){
        
    }
    onClickBindMobile(){

    }

    // update (dt) {}
}

// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Button, Component, EditBox, Label, log, Node, Sprite } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { BindMobileLayer } from "./BindMobileLayer";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('WithBackDetails')
export default class WithBackDetails extends Component {
    @property(Label)
    lbTips1: Label | null = null;
    @property(Label)
    lbTips2: Label | null = null;
    @property(Label)
    lbUserName: Label | null = null;
    @property(Label)
    lbEmail: Label | null = null;
    @property(Label)
    lbPanNo: Label | null = null;
    @property(Label)
    lbIFSCCode: Label | null = null;
    @property(Label)
    lbAccountNum: Label | null = null;
    @property(Label)
    lbEmailTips: Label | null = null;
    @property(Label)
    lbPanNoTips: Label | null = null;
    @property(Label)
    lbIFSCTips: Label | null = null;
    @property(Label)
    lbAllTips: Label | null = null;

    @property(EditBox)
    nameBox: EditBox | null = null;
    @property(EditBox)
    emailBox: EditBox | null = null;
    @property(EditBox)
    panBox: EditBox | null = null;
    @property(EditBox)
    ifscBox: EditBox | null = null;
    @property(EditBox)
    bankNumBox: EditBox | null = null;
    @property(EditBox)
    optBox: EditBox | null = null;
    @property(Node)
    optBtn: Node | null = null;
    @property(Node)
    otText:Node | null = null;
    @property(Node)
    submitBtn: Node | null = null;
    @property(Node)
    closeBtn:Node | null = null;
//    // LIFE-CYCLE CALLBACKS:
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage()
    }
    private m_withdrawInfo = null;
    start () {
    
        this.m_withdrawInfo = HallHttpDataMgr.getInstance().withdrawInfo
        this.initInfo()
        this.closeBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);

        this.submitBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.optBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage(){
        this.lbTips1.string = GlobalLanText.getStr("withBackDetails_uiStr1")
        this.lbTips2.string = GlobalLanText.getStr("withBackDetails_uiStr2")

        this.lbUserName.string = GlobalLanText.getStr("withBackDetails_uiStr3")
        this.lbEmail.string = GlobalLanText.getStr("withBackDetails_uiStr4")
        this.lbPanNo.string = GlobalLanText.getStr("withBackDetails_uiStr5")
        this.lbIFSCCode.string = GlobalLanText.getStr("withBackDetails_uiStr6")
        this.lbAccountNum.string = GlobalLanText.getStr("withBackDetails_uiStr7")
        this.lbEmailTips.string = GlobalLanText.getStr("withBackDetails_uiStr8")
        this.lbPanNoTips.string = GlobalLanText.getStr("withBackDetails_uiStr9")
        this.lbIFSCTips.string = GlobalLanText.getStr("withBackDetails_uiStr10")
        this.lbAllTips.string = GlobalLanText.getStr("withBackDetails_uiStr11")

        this.nameBox.placeholder = GlobalLanText.getStr("withBackDetails_uiStr12")
        this.emailBox.placeholder = GlobalLanText.getStr("withBackDetails_uiStr13")
        this.panBox.placeholder = GlobalLanText.getStr("withBackDetails_uiStr14")
        this.ifscBox.placeholder = GlobalLanText.getStr("withBackDetails_uiStr15")
        this.bankNumBox.placeholder = GlobalLanText.getStr("withBackDetails_uiStr16")
        this.optBox.placeholder = GlobalLanText.getStr("withBackDetails_uiStr17")
    }
    initRemote(){  
        ExternalFun.delayDisplayWindow(this.node,"WithBackDetails")
        let gdbackLay1 = this.node.getChildByName("gdbackLay1")
      
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,gdbackLay1.getChildByName("wbadiuckbg").getComponent(Sprite))
        //标题
        let url_1 = url_newwith + "withdraw_title_7.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,gdbackLay1.getChildByName("withdraw_title_7").getComponent(Sprite))
        //保存发送
        let url_6 = url_newwith + "btn_withdraw_sbmit.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.submitBtn.getChildByName("bigzne3").getComponent(Sprite)) 
    }
    onBtnCallBack(event){
        let targ = event.target

        if(targ == this.submitBtn){
            this.subInfo()
        }else if(targ == this.closeBtn){
            this.node.active = false;
            AudioPlay.getInstance().playWindowSound(0);

        }else if(targ == this.optBtn){
            this.getOptInfo()
        }

    }
    subInfo(){
        let accountNum = this.bankNumBox.string.trim();
        let userName = this.nameBox.string.trim();
        let panoNum = this.panBox.string.trim();
        let ifsNum = this.ifscBox.string.trim();
        let emailStr = this.emailBox.string.trim();

        if(accountNum == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str1"));
            return
        }

       // match pure number
        var reg = new RegExp("^[0-9]+$");
        var isok = reg.test(accountNum);
        if (!isok) {
           //paytm
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str1"));
            return;
        }

        if(userName == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str2"));
            return
        }

       // match panno
        let pattern = /^[A-Za-z]{5}\d{4}[A-Za-z]$/;
        if(!pattern.test(panoNum)){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str3"));
            return
        }

        pattern = /^[A-Za-z]{4}[0][0-9]{6}$/;
        if(!pattern.test(ifsNum)){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str4"));
            return
        }

        ifsNum = ifsNum.toUpperCase()

        if(emailStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str5"));
            return
        }

        let iNum = 0
        for (let index = 0; index < emailStr.length; index++) {
            if(emailStr[index] == "@"){
                iNum ++
            }
        }

        pattern = /^[A-Za-z0-9%.%%%+\-]*@[A-Za-z0-9\-]+\.[A-Za-z]+$/;
        if(iNum != 1 || !pattern.test(emailStr)){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str6"));
            return
        }

        emailStr = emailStr.replace(/\s+/g, '');

        let optStr = this.optBox.string.trim();
        if(optStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str7"));
            return
        }

        if(!reg.test(optStr) || optStr.length != 4){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_str8"));
            return
        }

        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("userName=" + userName)
        params.push("accountNumber=" + accountNum)
        params.push("bankName=")
        params.push("phoneNumber=" + this.m_withdrawInfo.phone)
        params.push("panNo=" + panoNum)
        params.push("IFSCCode=" + ifsNum)
        params.push("bankNameBranch=")
        params.push("email=" + emailStr)
        params.push("aadhaarNo=")
        params.push("smsCode=" + optStr)

        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/bind/withdrawalsInfo", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();

            if(!err && info){
                if(info["msg"] == "SUCCESS"){
                    ExternalFun.getEventCenter().emit("UPDATE_WITHDRAW");

                    this.optBox.string = ""
                    this.node.active = false;
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
                }

            }else{
                log("http request error")
            }
        })
    }
    getOptInfo(){
        if(!this.optBtn.getComponent(Button).interactable){
            log("cannot click again")
            return
        }
        let param = []
        param.push(`phoneNumbers=${this.m_withdrawInfo.phone}`)
        param.push(`prefix=91`)
        param.push(`machineId=${MultiPlatform.getInstance().getAndroidID()}`)
        param.push(`type=303`)
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/sm/send", param.join("&"), (err, info)=>{
            if(!err && info){
                if(info["data"] == "OK"){
                    this.showCodeAni()
                    return
                }
                ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
            }
        })
    }
    initInfo(){
        if(this.m_withdrawInfo.bindWithdrawalsState && this.m_withdrawInfo.accountsInfoBindWithdrawals){
            let bInfo = this.m_withdrawInfo.accountsInfoBindWithdrawals;
            this.bankNumBox.string = bInfo.accountNumber + ""
            this.nameBox.string = bInfo.userName + ""
            this.panBox.string = bInfo.panNo;
            this.ifscBox.string = bInfo.ifsccode;
            this.emailBox.string = bInfo.email;
        }
    }
    private m_timer = null;
    showCodeAni(){
        var timeTotle = 60;
        this.otText.getComponent(Label).string = timeTotle + GlobalLanText.getStr("withBackDetails_string2")
        this.optBtn.getComponent(Button).interactable = false;
        if(this.m_timer){
            clearInterval(this.m_timer);
            this.m_timer = null;
        }

        var self = this;
        this.m_timer = setInterval(()=>{
            if(self){
                timeTotle -= 1;
                self.otText.getComponent(Label).string = timeTotle + GlobalLanText.getStr("withBackDetails_string2")

                if(timeTotle == 0){
                    self.otText.getComponent(Label).string = GlobalLanText.getStr("withBackDetails_string1")
                    self.optBtn.getComponent(Button).interactable = true;
                    if(this.m_timer){
                        clearInterval(this.m_timer);
                        this.m_timer = null;
                    }
                }
            }else{
                clearInterval(this.m_timer);
                this.m_timer = null;
            }
        }, 1000)
    }
//    // update (dt) {}
}

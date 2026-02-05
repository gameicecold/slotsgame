// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Button, Component, EditBox, instantiate, Label, log, Node, Sprite, } from 'cc';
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

@ccclass('WithBackDetails_Indonesia')
export default class WithBackDetails_Indonesia extends Component {

    @property(EditBox)
    pixCardNumberBox: EditBox | null = null;
    @property(EditBox)
    pixNameBox: EditBox | null = null;
    @property(EditBox)
    pixEmailBox: EditBox | null = null;
  
    @property(Node)
    pixCpfBtn: Node | null = null;

    @property(Node)
    pixSelectBtn: Node | null = null;
    @property(Node)
    pixSelectSanJiaoBtn: Node | null = null;
    @property(Node)
    pixCloseSelcetBtn: Node | null = null;
    @property(Label)
    pixSelectLable: Label | null = null;
    @property(Node)
    pixSelectTable: Node | null = null;
    @property(Node)
    submitBtn: Node | null = null;
    @property(Node)
    closeBtn:Node | null = null;

    @property(Node)
    scrollViewCenter:Node | null = null;
    @property(Node)
    bank_item:Node | null = null;

    private _pixTypeString:string = "Bank Negara Indonesia(BNI)"
    private _bankNameList = ["Bank Negara Indonesia(BNI)","Bank Rakyat Indonesia(BRI)","OVO","Bank Syariah Mandiri","Bank Syariah Indonesia(BSI)","GOPAY","DANA","Bank Permata","Bank Mandiri","Bank Danamon","Bank Tabungan Negara (BTN)","Bank Sinarmas","Bank CIMB Niaga","Bank Central Asia"]
//    // LIFE-CYCLE CALLBACKS:
     onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
     }
    private m_withdrawInfo = null;
    start () {  
        this.pixSelectLable.string = this._pixTypeString
        this.pixSelectBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixSelectSanJiaoBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixCloseSelcetBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.closeBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.submitBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixCpfBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
       

        this.m_withdrawInfo = HallHttpDataMgr.getInstance().withdrawInfo
        this.pixCardNumberBox.maxLength = 30
        this.pixCardNumberBox.inputMode = EditBox.InputMode.NUMERIC;
        this.pixCardNumberBox.node.getChildByName("TEXT_LABEL").getComponent(Label).verticalAlign = Label.VerticalAlign.CENTER
        this.pixNameBox.maxLength = 32
        this.pixNameBox.inputMode = EditBox.InputMode.ANY;
        this.pixNameBox.node.getChildByName("TEXT_LABEL").getComponent(Label).verticalAlign = Label.VerticalAlign.CENTER
        this.pixEmailBox.maxLength = 40
        this.pixEmailBox.inputMode = EditBox.InputMode.ANY;
        this.pixEmailBox.node.getChildByName("TEXT_LABEL").getComponent(Label).verticalAlign = Label.VerticalAlign.CENTER

        this.initBankListView()
        this.initInfo()
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initBankListView(){
        this.scrollViewCenter.removeAllChildren()
        this._bankNameList.forEach((element,index)=>{
            let tBtn = instantiate(this.bank_item)
            tBtn.active = true
            tBtn.getChildByName("str").getComponent(Label).string = element
            tBtn.on(Node.EventType.TOUCH_END, this.onBankSelect, this);
            this.scrollViewCenter.addChild(tBtn)
        })
    }
    initRemote(){  
        let gdbackLay1 = this.node.getChildByName("gdbackLay1")
      
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,gdbackLay1.getChildByName("wbadiuckbg").getComponent(Sprite))
        //标题
        let url_1 = url_newwith + "withdraw_title_7.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,gdbackLay1.getChildByName("withdraw_title_7").getComponent(Sprite))
        //保存发送
        let url_6 = url_newwith + "btn_withdraw_sbmit.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.submitBtn.getChildByName("bigzne3").getComponent(Sprite)) 
    }
    onBankSelect(event){
        let targ = event.target
        this._bankNameList.forEach((element ,index)=>{
            if(targ.siblingIndex == index){
                this.setSelectPixType(element,0)
            }
        })
    }
    onBtnCallBack(event){
        let targ = event.target
        if(targ == this.submitBtn){
            this.subInfo()
        }else if(targ == this.closeBtn){
            this.node.active = false;
            AudioPlay.getInstance().playWindowSound(0);
        }else if(targ == this.pixSelectBtn || targ == this.pixSelectSanJiaoBtn){
            AudioPlay.getInstance().playWindowSound(1);
            this.pixSelectTable.active = true
        }else if(targ == this.pixCloseSelcetBtn){
            AudioPlay.getInstance().playWindowSound(0);
            this.pixSelectTable.active = false
        }
    }

    setSelectPixType(typeString:string ,typeIndex){
        AudioPlay.getInstance().playWindowSound(1);
        // if(this._pixType != typeIndex){
        //    this.pixCardNumberBox.string = ""
        //    this.pixNameBox.string =""
        //    this.pixEmailBox.string = ""
        // }
        this._pixTypeString = typeString
        this.pixSelectLable.string = this._pixTypeString
        this.pixSelectTable.active = false
    }
    // 判断是不是都是数字
    isNumber(str) {
        var numRegexp = /[0-9]/g;
        for (let i = 0; i < str.length; i++) {
            var numberStr = str[i].match(numRegexp);
            if (numberStr == null) { // 包含数字
                return false;
            }
        }
        return true;
    }
    /****@**.****/
    isEmail(str) {
        var re = /^([A-Za-z0-9_\-\.\u4e00-\u9fa5])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,8})$/;
        if (re.test(str)) {
            return true;
        } else {
            return false;
        }
    }
  
    subInfo(){
        let contaStr = this.pixCardNumberBox.string.trim();
        let nameStr = this.pixNameBox.string.trim();
        let emailStr = this.pixEmailBox.string.trim();
        if(contaStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str1"));
            return
        }
        if(nameStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str2"));
            return
        }
        if(emailStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str3"));
            return
        }

      
        if(this.isNumber(contaStr) == false){
            //输入类型不对 
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str5"));
            return
        }
        if(contaStr.length > 30){
            //长度不对
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str6"));
            return
        }
        if(nameStr.length > 32){
            //长度不对
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str7"));
            return
        }
        if(emailStr.length > 40){
            //长度不对
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str8"));
            return
        }
        if(this.isEmail(emailStr) == false){
            //邮箱格式不对
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Indonesia_str4"));
            return
        }
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("bankName=" + this._pixTypeString)//yinhangming
        params.push("userName=" +nameStr)   //yonghuming
        params.push("accountNumber=" +contaStr)//kahao
        params.push("phoneNumber=" + this.m_withdrawInfo.phone) //手机号
        params.push("email=" + emailStr) //email
        params.push("IFSCCode=" +contaStr)
        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/bind/withdrawalsInfo", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();

            if(!err && info){
                if(info["msg"] == "SUCCESS"){
                    ExternalFun.getEventCenter().emit("UPDATE_WITHDRAW");
                    this.node.active = false;
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
                }
            }else{
                log("http request error")
            }
        })
        //============================================================//
    }
    initInfo(){
        if(this.m_withdrawInfo != null && this.m_withdrawInfo.bindWithdrawalsState && this.m_withdrawInfo.accountsInfoBindWithdrawals){
            let bInfo = this.m_withdrawInfo.accountsInfoBindWithdrawals;
            this.pixCardNumberBox.string = bInfo.accountNumber + ""
            this.pixNameBox.string = bInfo.userName + ""
            this.pixEmailBox.string = bInfo.ifsccode;
            this._bankNameList.forEach((element,index)=>{
                if(element == bInfo.bankName){
                    this.pixSelectLable.string = this._bankNameList[index]
                }
            })
        }
    }
    // update (dt) {}
}

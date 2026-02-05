// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Button, Component, EditBox, Label, log, Node, Sprite, } from 'cc';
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

@ccclass('WithBackDetails_Brazil')
export default class WithBackDetails_Brazil extends Component {

    @property(EditBox)
    pixContaBox: EditBox | null = null;
    @property(EditBox)
    pixNameBox: EditBox | null = null;
    @property(EditBox)
    pixCpfBox: EditBox | null = null;
  
    @property(Node)
    pixCpfBtn: Node | null = null;
    @property(Node)
    pixPhoneBtn: Node | null = null;
    @property(Node)
    pixEmailBtn: Node | null = null;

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

    @property(Label)
    LbVinputTitle: Label [] = [];

    private _pixTypeString:string = GlobalLanText.getStr("withBackDetails_Brazil_uiStr10")
    private _pixType:number = 0 
//    // LIFE-CYCLE CALLBACKS:
     onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage()
    
     }
    private m_withdrawInfo = null;
    start () {  
        this.pixSelectLable.string = this._pixTypeString
        this._pixType = 0
        this.pixSelectBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixSelectSanJiaoBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixCloseSelcetBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.closeBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.submitBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixCpfBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixPhoneBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);
        this.pixEmailBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);

        this.m_withdrawInfo = HallHttpDataMgr.getInstance().withdrawInfo
        this.pixContaBox.maxLength = 11
        this.pixContaBox.inputMode = EditBox.InputMode.NUMERIC;
        this.pixContaBox.node.getChildByName("TEXT_LABEL").getComponent(Label).verticalAlign = Label.VerticalAlign.CENTER
        this.pixNameBox.maxLength = 32
        this.pixNameBox.inputMode = EditBox.InputMode.ANY;
        this.pixNameBox.node.getChildByName("TEXT_LABEL").getComponent(Label).verticalAlign = Label.VerticalAlign.CENTER

        this.initInfo()
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage(){
        //ui1-4
        this.LbVinputTitle.forEach((ele,index) => {
            index = index + 1
            ele.string = GlobalLanText.getStr("withBackDetails_Brazil_uiStr"+index)
        });

        this.pixContaBox.placeholder = GlobalLanText.getStr("withBackDetails_Brazil_uiStr7")
        this.pixNameBox.placeholder = GlobalLanText.getStr("withBackDetails_Brazil_uiStr8")
        this.pixCpfBox.placeholder = GlobalLanText.getStr("withBackDetails_Brazil_uiStr9")

        this.pixCpfBtn.getChildByName("str").getComponent(Label).string = GlobalLanText.getStr("withBackDetails_Brazil_uiStr10")
        this.pixPhoneBtn.getChildByName("str").getComponent(Label).string = GlobalLanText.getStr("withBackDetails_Brazil_uiStr5")
        this.pixEmailBtn.getChildByName("str").getComponent(Label).string = GlobalLanText.getStr("withBackDetails_Brazil_uiStr6")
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
        }else if(targ == this.pixCpfBtn){
           this.setSelectPixType(GlobalLanText.getStr("withBackDetails_Brazil_uiStr10"),0)
        }else if(targ == this.pixPhoneBtn){
            this.setSelectPixType(GlobalLanText.getStr("withBackDetails_Brazil_uiStr5"),1)
        }else if(targ == this.pixEmailBtn){
            this.setSelectPixType(GlobalLanText.getStr("withBackDetails_Brazil_uiStr6"),2)
        }
    }
    
    setSelectPixType(typeString:string ,typeIndex){
        AudioPlay.getInstance().playWindowSound(1);
        if(this._pixType != typeIndex){
           this.pixContaBox.string = ""
           this.pixNameBox.string =""
           this.pixCpfBox.string = ""
        }
        this._pixTypeString = typeString
        this._pixType = typeIndex
        this.pixSelectLable.string = this._pixTypeString
        this.pixSelectTable.active = false
        if(this._pixType == 0 || this._pixType == 1){
            this.pixContaBox.maxLength = 11
            this.pixContaBox.inputMode = EditBox.InputMode.NUMERIC;
            this.pixNameBox.maxLength = 32
            this.pixNameBox.inputMode = EditBox.InputMode.ANY;
        }else if(this._pixType == 2){
            this.pixContaBox.maxLength = 40
            this.pixContaBox.inputMode = EditBox.InputMode.ANY;
            this.pixNameBox.maxLength = 32
            this.pixNameBox.inputMode = EditBox.InputMode.ANY;
        }
        this.pixContaBox.node.getChildByName("TEXT_LABEL").getComponent(Label).verticalAlign = Label.VerticalAlign.CENTER
        this.pixNameBox.node.getChildByName("TEXT_LABEL").getComponent(Label).verticalAlign = Label.VerticalAlign.CENTER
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
        let contaStr = this.pixContaBox.string.trim();
        let nameStr = this.pixNameBox.string.trim();
        let cpfStr = this.pixCpfBox.string.trim();
        if(contaStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str1"));
            return
        }
        if(nameStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str2"));
            return
        }
        if(cpfStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str3"));
            return
        }

        if(this._pixType == 0 || this._pixType == 1){ //CPF PHONE
            if(this.isNumber(contaStr) == false){
                //输入类型不对 
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str4"));
                return
            }
            if(contaStr.length != 11 ){
                //长度不对
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str5"));
                return
            }
            if(nameStr.length > 32){
                //长度不对
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str6"));
                return
            }
        }else if(this._pixType == 2){ //EMAIL
            if(this.isEmail(contaStr)== false){
                //输入类型不对 
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str9"));
                return
            }
            if(contaStr.length > 40){
                //长度不对
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str5"));
                return
            }
            if(nameStr.length > 32){
                //长度不对
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str6"));
                return
            }
        }
        if(cpfStr.length != 11){
            //长度不对
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str7"));
            return
        }
        if(this.isNumber(cpfStr) == false){
            //不为全数字
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBackDetails_Brazil_str8"));
            return
        }
        
        let typeStrArr = ["CPF","PHONE","EMAIL"]
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("bankName=" + typeStrArr[this._pixType])
        params.push("accountNumber=" +contaStr)
        params.push("userName=" +nameStr)
        params.push("IFSCCode=" +cpfStr)

        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/bind/withdrawalsInfo", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                if(info["msg"] == "SUCCESS"){
                    if(info.data["code"] == 200){
                        this.node.active = false;
                        ExternalFun.getEventCenter().emit("UPDATE_WITHDRAW");
                       
                    }else{
                        ExternalFun.getToastLayer().showToast(1.5, info.data["msg"]);
                    }
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
                }
            }else{
                log("http request error")
            }
        })
    }
    getOptInfo(){
        // if(!this.optBtn.getComponent(Button).interactable){
        //     log("cannot click again")
        //     return
        // }
        // let param = []
        // param.push(`phoneNumbers=${this.m_withdrawInfo.phone}`)
        // param.push(`prefix=91`)
        // param.push(`machineId=${MultiPlatform.getInstance().getAndroidID()}`)
        // param.push(`type=303`)
        // HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/sm/send", param.join("&"), (err, info)=>{
        //     if(!err && info){
        //         if(info["data"] == "OK"){
        //             this.showCodeAni()
        //             return
        //         }
        //         ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
        //     }
        // })
    }
    initInfo(){
        let typeStrArr = ["CPF","PHONE","EMAIL"]
        if(this.m_withdrawInfo != null && this.m_withdrawInfo.bindWithdrawalsState && this.m_withdrawInfo.accountsInfoBindWithdrawals){
            let bInfo = this.m_withdrawInfo.accountsInfoBindWithdrawals;
            this.pixContaBox.string = bInfo.accountNumber + ""
            this.pixNameBox.string = bInfo.userName + ""
            this.pixCpfBox.string = bInfo.ifsccode;
            typeStrArr.forEach((element,index)=>{
                if(element == bInfo.bankName){
                    this._pixType = index
                    this.pixSelectLable.string = typeStrArr[index]
                }
            })
        }
    }
    private m_timer = null;
    showCodeAni(){
        // var timeTotle = 60;
        // this.otText.getComponent(Label).string = timeTotle + GlobalLanText.getStr("withBackDetails_string2")
        // this.optBtn.getComponent(Button).interactable = false;
        // if(this.m_timer){
        //     clearInterval(this.m_timer);
        //     this.m_timer = null;
        // }

        // var self = this;
        // this.m_timer = setInterval(()=>{
        //     if(self){
        //         timeTotle -= 1;
        //         self.otText.getComponent(Label).string = timeTotle + GlobalLanText.getStr("withBackDetails_string2")

        //         if(timeTotle == 0){
        //             self.otText.getComponent(Label).string = GlobalLanText.getStr("withBackDetails_string1")
        //             self.optBtn.getComponent(Button).interactable = true;
        //             if(this.m_timer){
        //                 clearInterval(this.m_timer);
        //                 this.m_timer = null;
        //             }
        //         }
        //     }else{
        //         clearInterval(this.m_timer);
        //         this.m_timer = null;
        //     }
        // }, 1000)
    }
//    // update (dt) {}
}

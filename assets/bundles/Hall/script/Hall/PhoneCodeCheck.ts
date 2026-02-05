import { _decorator, Component, Node, Label, log, Button, EditBox } from 'cc';
const {ccclass, property} = _decorator;

import { BaseFrame } from "../../../../Script/BaseFrame";
import { ButtonClickManager } from "../../../../Script/External/ButtonClickManager";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalTips } from "../../../../Script/External/GlobalTips";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { CMD_SC_BlindMobile } from "../../../../Script/Head/CMD_GameServer";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// import { LogonFrame } from "../../../../Script/Model/LogonFrame";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
// import { HallFrame } from "../Model/HallFrame";
import { Hall_Animation } from "./Hall_Animation";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('PhoneCodeCheck')
export class PhoneCodeCheck extends Component {
    @property(Node)
    node_PhoneLogin: Node = null;
    @property(Label)
    lblranum: Label = null;

    private myVar = 0;
    private _sureAction:Function = null;
    onLoad () {
        this.initLoginPhoneLayer();
        ExternalFun.getEventCenter().on("MSG_BLIND_RESULT",this.onBlindResult,this);

        // this.node.active = false;
        // var nodeAction = this.node.getChildByName("nodeAction");
      //   ExternalFun.openLayerAction2(nodeAction, null);
      var num = GlobalUserItem.regscore || 2000;
      this.lblranum.string = ""+num;
    }

    start () {
        
    }
    onBlindResult(data:CMD_SC_BlindMobile){
        log("PhoneCodeBack",data);
        if(data.cbResult == 1){
            // ExternalFun.getTipLayer().showTip("blind success",null,2);

            ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("phoneCodeCheck_str1"));
            BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_QUERY_INSURE_INFO);
            // GameFrameEngine.getInstance().sendCSFirstRechargeInfo();
          //  HallFrame.getInstance().sendUserInfo();
            this.node.removeFromParent();
            Hall_Animation.getInstance().flyAni();
        }else{
            ExternalFun.getTipLayer().showTip(data.szNotifyContent,null,2);
        }

    }

    setSureAction(fun:Function){
        this._sureAction = fun;
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
     }

    initLoginPhoneLayer(){
        //绑定按钮事件
        var btn_phoneLogin = this.node_PhoneLogin.getChildByName("btn_phoneLogin").getComponent(Button);
        btn_phoneLogin.node.on(Node.EventType.TOUCH_END, this.btnPhoneLoginCallback, this);
  
        var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
        btn_message.node.on(Node.EventType.TOUCH_END, this.btnPhoneLoginCallback, this);
        var phoneSendTip = this.node_PhoneLogin.getChildByName("sendTip");
        phoneSendTip.active = false;
     }

     btnPhoneLoginCallback(event) {
        var button = event.target;
        var btn = button.getComponent(Button);
        if(!btn.interactable)return;
        if ((button.name == "btn_message")) {
            var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
            if (!btn_message.interactable) {
                return;
            }
            if(ButtonClickManager.enableClick){
                ButtonClickManager.updateTimeLimit(2000);
             }else{
                // ExternalFun.getToastLayer().showToast(1.5,"dianjiguoduo");
                log("dianjiguoduo");
                return;
             }
            //发送短信验证
            var edit_account = this.node_PhoneLogin.getChildByName("editbox_account").getComponent(EditBox);
            var length = edit_account.string.length;
            if(length != 10)
            {
               ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("phoneCodeCheck_str2"));
               return;
            }
            var account = GlobalLanText.getStr("phoneCodeCheck_string1")+edit_account.string;

            // this.onGetMessageCode(Number(account),function(){
            //     this.onSendMSG_BigFun();
            // }.bind(this));
            HttpMgr.getInstance().onGetMessageCode(Number(account), function () {
               this.onSendMSG_BigFun();
            }.bind(this));
        }
        else if ((button.name == "btn_phoneLogin")) {
            //发送注册
            //获取参数
            var edit_account = this.node_PhoneLogin.getChildByName("editbox_account").getComponent(EditBox);
            var edit_sign = this.node_PhoneLogin.getChildByName("editbox_sign").getComponent(EditBox);
    
            if(edit_account.string=="" ||edit_sign.string == ""){
                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("phoneCodeCheck_str3"));
                // this.node.removeFromParent();
                // Hall_Animation.getInstance().flyAni();
                return 
            }

            // var account = "91"+edit_account.string;
            // var szMachineID = MultiPlatform.getInstance().getUUID();
            // LogonFrame.getInstance().onLogonPhone(szMachineID,account,edit_sign.string);
            var account = "91"+edit_account.string;
            // GameFrameEngine.getInstance().onSendBindMobile(account,edit_sign.string);
            var szMachineID = MultiPlatform.getInstance().getUUID();
            //LogonFrame.getInstance().onLogonPhone(szMachineID, account, edit_sign.string);
            if(this._sureAction){
                this._sureAction();
            }
            window.clearInterval(this.myVar);
            this.recoverOPT();
        }
  
     }

     onSendMSG_BigFun(){
        this.getCodeBack();
     }
  
     getCodeBack(){
        //按钮不可用60秒
        var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
        btn_message.interactable = false;
        var label = this.node_PhoneLogin.getChildByName("OPT").getChildByName("Label").getComponent(Label);
        this.node_PhoneLogin.getChildByName("OPT").active = true;
        var sendTip = this.node_PhoneLogin.getChildByName("sendTip");
        sendTip.active = true;
        var timeTotle = 60;
        label.string = timeTotle + GlobalLanText.getStr("phoneCodeCheck_string2");
        window.clearInterval(this.myVar);
        var self = this;
        this.myVar = window.setInterval(function () {
           label.string = timeTotle + GlobalLanText.getStr("phoneCodeCheck_string2");
           timeTotle -= 1;
           if (0 == timeTotle) {
              label.string = GlobalLanText.getStr("phoneCodeCheck_string3");
              btn_message.interactable = true;
              self.node_PhoneLogin.getChildByName("OPT").active = false;
              sendTip.active = false;
              window.clearInterval(self.myVar);
           }
        }, 1000);
     }

   //   onGetMessageCode(PhoneNum: Number,back:Function = null) {
   //      log("发送短信验证--------->", PhoneNum);
   //      var url  = PublicDefine.bigFuncWeburl;
   //      var action = Object.create(null);
   //      action.action = "sendsms";
   //      action.channelCode = GlobalUserItem.channelCode;
   //      action.mobile = PhoneNum;
   //      action.codeType=2;
   //      action.appId = GlobalUserItem.bigFunAppid;
   //      var timestamp=new Date().getTime();
   //      action.timestamp = ""+timestamp;
  
   //      var tt = Object.create(null);
   //      tt.action = action.action;
   //      tt.channelCode = GlobalUserItem.channelCode;
   //      tt.mobile = action.mobile;
   //      tt.timestamp = action.timestamp;
   //      var sign = ExternalFun.getBigfunSin(tt);
   //      action.sign = sign;
   //      HttpMgr.getInstance().sendRequset_get(url,action,function(err,data){
   //         if(err!=null)return;
   //         var response = data;
   //         var responseJson = JSON.parse(response)
   //         if (responseJson.code){
   //            ExternalFun.getToastLayer().showToast(2, responseJson.msg);
   //         }else{
   //          ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("phoneCodeCheck_str4"));
   //            if(back)
   //            back();
              
   //         }
   //      });
   //   }

     recoverOPT(){
        var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
        var sendTip = this.node_PhoneLogin.getChildByName("sendTip");
        var label = this.node_PhoneLogin.getChildByName("OPT").getChildByName("Label").getComponent(Label);
        label.string = "send";
        btn_message.interactable = true;
        this.node_PhoneLogin.getChildByName("OPT").active = false;
        sendTip.active = false;
        window.clearInterval(this.myVar);
     }

     onClickClose(){
        //this.node.active = false;
        this.node.removeFromParent();
     }
    // update (dt) {}
}


/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Button, Component, _decorator,Node, Label, log, Event, sys, EditBox, sp, Sprite, UITransform } from "cc";
import { AudioPlay } from "../External/AudioPlay";
import { ButtonClickManager } from "../External/ButtonClickManager";
import { ExternalFun } from "../External/ExternalFun";
import { GlobalTips } from "../External/GlobalTips";
import { MultiPlatform } from "../External/MultiPlatform";
import { GlobalLanText } from "../Lan/GlobalLanText";
import { GlobalUserItem } from "../Model/GlobalUserItem";
// import { LogonFrame } from "../Model/LogonFrame";
import { PublicDefine } from "../Model/PublicDefine";
import SceneManager from "../Model/SceneManager";
import { HttpMgr, HttpMgrType } from "../Net/HttpMgr";
import { LogonLayer } from "./LogonLayer";


const { ccclass, property } = _decorator;

@ccclass("AccountLayer")
export class AccountLayer extends Component {

   // @property(Button)
   // btn_close: Button;

   // @property(Layout)
   // node_logon: Layout;

   // @property(Layout)
   // node_regesiter: Layout;

   // @property(Layout)
   // node_findPass: Layout;
   // @property(Node)
   // womenSk: Node = null;

   @property(Node)
   imgBg: Node = null;

   @property(Node)
   imgTitle: Node = null;

   @property(Node)
   imgLine: Node = null;
   
   @property(Node)
   node_PhoneLogin: Node = null;
   @property(Button)
   btn_Phonelogin: Button = null;

   @property(Node)
   logon_Node:Node = null;

   @property(Label)
   awardNum:Label = null;

   @property(Node)
   pSelect1:Node = null

   @property(Node)
   pSelect2:Node = null


   @property(Node)
   poliBtn:Node = null

   @property(Label)
   textLb:Label = null;

   private myVar = 0;


   onLoad() {
      //初始化
      log("AccountLayer start");
      //+18
      this.textLb.string = GlobalLanText.getStr("AccountLogonLayer_str1") 
      //get coin
      //this.awardNum.string = GlobalLanText.getStr("AccountLogonLayer_str2") + GlobalUserItem.getCurrentTagStr() + GlobalUserItem.firstInitScore 
      //+91 +55
      let area = this.node_PhoneLogin.getChildByName("szst").getChildByName("lnbel").getComponent(Label) 
      area.string = GlobalLanText.getStr("accountLayer_uiStr1")
      //input phone
      
      let edit_phone = this.node_PhoneLogin.getChildByName("editbox_account").getComponent(EditBox)
      edit_phone.placeholder = GlobalLanText.getStr("accountLayer_uiStr2")
      edit_phone.maxLength = Number(GlobalLanText.getStr("public_phonelength_str"))
      //input sign
      let edit_sign = this.node_PhoneLogin.getChildByName("editbox_sign").getComponent(EditBox)
      edit_sign.placeholder = GlobalLanText.getStr("accountLayer_uiStr3")
      this.initLoginPhoneLayer();

      if(GlobalLanText.getLoadRemoteSwitch()){
         this.initRemote()
         this.initRemoteAni()
      }
      this.initLanguage()
   }
   initLanguage() {
      if(GlobalLanText.getLanguage() == "India" ){
         this.btn_Phonelogin.node.getChildByName("icon").getComponent(UITransform).setContentSize(140,45)
      }else if(GlobalLanText.getLanguage() == "Indonesia" ){
         this.textLb.fontSize = 18
         this.btn_Phonelogin.node.getChildByName("icon").getComponent(UITransform).setContentSize(200,45)
      }else if(GlobalLanText.getLanguage() == "Brazil"){
         this.btn_Phonelogin.node.getChildByName("icon").getComponent(UITransform).setContentSize(170,45)
      }
  }
   initRemoteAni(){
      // let url_hall_girl = GlobalLanText.lanDownLoadUrl + "tfonzt/hall_girl"
      // let Spk_1 = this.womenSk.getComponent(sp.Skeleton)
      // ExternalFun.getInstance().loadRemoteSkeleton(url_hall_girl,"hall_girl", Spk_1) 
   }
   initRemote(){
      let url_tfonzt = GlobalLanText.lanDownLoadUrl + "tfonzt/"
      let url_1 = url_tfonzt + "logon_small_bg.png"
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.imgBg.getComponent(Sprite))

      let url_2 = url_tfonzt + "Login_title.png"
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, this.imgTitle.getComponent(Sprite))

      let url_3 = url_tfonzt + "btn_pp.png"
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3, this.poliBtn.getComponent(Sprite))

      let url_4 = url_tfonzt + "badzgeust.png"
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4, this.btn_Phonelogin.getComponent(Sprite))

      let url_5 = url_tfonzt + "logon_line.png"
      ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5, this.imgLine.getComponent(Sprite))
   }
   initFirstInitScore(){
      this.awardNum.string = GlobalLanText.getStr("AccountLogonLayer_str2") + GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(GlobalUserItem.bindphonereward))  
   }
   initBtnEnable(isEnable) {
      this.btn_Phonelogin.interactable = isEnable;
      var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
      btn_message.interactable = isEnable;
   }

   start() {
      
      // GlobalUserItem.TDOnEvent("login_mobile_open","LoginLayer");

      // Canvas.instance.node.on(Node.EventType.SIZE_CHANGED, this.onSizeChanged, this);
      // this.onSizeChanged(null);
      var nodeAction = this.node.getChildByName("nodeAction");
      //ExternalFun.openLayerAction(nodeAction, () => { this.onSizeChanged(null); }, 1.2);
      ExternalFun.getEventCenter().on("CAN_LOGON", this.onCanLogon, this);
      ExternalFun.getEventCenter().on("SendMSG_BigFun", this.onSendMSG_BigFun, this);

      this.pSelect1.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      this.pSelect2.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      this.poliBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

      let st = sys.localStorage.getItem("click_policy") || 1
      if(st == 1){
         this.pSelect2.active = true
      }else{
         this.pSelect2.active = false
      }
   }


   private onCanLogon(e: Event): void {
      var btn_logon = this.node_PhoneLogin.getChildByName("btn_phoneLogin").getComponent(Button);
      btn_logon.interactable = true;
   }

   onDisable(): void {
      ExternalFun.getEventCenter().targetOff(this);
      window.clearInterval(this.myVar);
   }

   // onDestroy() {
   //    window.clearInterval(this.myVar);
   // }

   //总的屏幕适配方法，对游戏场景及所有打开的窗口进行缩放
   private onSizeChanged(e: Event): void {
      log("屏幕大小改变，进行适配");

//       var dht: number = Canvas.instance.designResolution.height;
//       var ht: number = winSize.height;
//       var scale = 1;
//       // log(ht, dht)
//       var shdow = this.node.getChildByName("layout").getComponent(Layout);
//       if (ht < dht) {//实际屏幕偏扁时进行缩放
//          scale = Math.floor(ht / dht * 10) / 10;
//          shdow.node.scale = Math.ceil(dht / ht * 10) / 10 * 3;
//       }
//       else {

//          shdow.node.scaleY = ht / dht;
//       }
//       this.node.scale = scale;
   }


   _onSceneLaunched() {

   }

   btnCallback(event) {
      var button = event.target;

      // if ((button.name == "layout")) {
      //    window.clearInterval(this.myVar);
      //    AudioPlay.getInstance().playWindowSound(0);
      //    this.node.removeFromParent();
      // }
      log("btnCallback");
      if(button == this.pSelect1){
         this.pSelect2.active = true
         sys.localStorage.setItem("click_policy", 1)
      }else if(button == this.pSelect2){
         this.pSelect2.active = false
         sys.localStorage.setItem("click_policy", 0)
      }else if(button == this.poliBtn){
         let pUrl = GlobalUserItem.hallMainInfo.privacyPolicy
         // sys.openURL(pUrl)
         MultiPlatform.getInstance().callPayUrl(pUrl)
      }

   }

   isSelectPolicy(){
      return this.pSelect2.active == true;
   }


   //现在登录界面node_logon都是在的
   //界面跳转(1登录， 2注册， 3找回密码)
   onNodeChange(type: number) {
      //this.node_logon.node.active = (type == 1);
      //this.node_regesiter.node.active = (type == 2);
      //this.node_findPass.node.active = (type == 3);
   }

   //选择框事件 
   toggleCallback(event) {
      log("toggleCallback");
      var toggle = event;
      if (toggle.isChecked) //选中
      {
         //记录密码
         sys.localStorage.setItem('rememberPass', 1);

      }
      else //未选中
      {
         //清除记录密码
         sys.localStorage.setItem('rememberPass', 0);
      }
   }

   initLoginPhoneLayer() {
      //绑定按钮事件
      var btn_phoneLogin = this.node_PhoneLogin.getChildByName("btn_phoneLogin").getComponent(Button);
      btn_phoneLogin.node.on(Node.EventType.TOUCH_END, this.btnPhoneLoginCallback, this);

      var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
      btn_message.node.on(Node.EventType.TOUCH_END, this.btnPhoneLoginCallback, this);
      var phoneSendTip = this.node_PhoneLogin.getChildByName("sendTip");
      phoneSendTip.active = false;

      var loginPhone = sys.localStorage.getItem('LoginPhone'+ MultiPlatform.getInstance().getAndroidID());
      if (loginPhone) {
         this.node_PhoneLogin.getChildByName("editbox_account").getComponent(EditBox).string = loginPhone;
      }

   }

   recoverOPT() {
      var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
      var sendTip = this.node_PhoneLogin.getChildByName("sendTip");
      var label = this.node_PhoneLogin.getChildByName("OPT").getChildByName("Label").getComponent(Label);
      label.string = GlobalLanText.getStr("accountLayer_string1")
      btn_message.interactable = true;
      this.node_PhoneLogin.getChildByName("OPT").active = false;
      sendTip.active = false;
      window.clearInterval(this.myVar);
   }

   btnPhoneLoginCallback(event) {
      var button = event.target;
      var btn = button.getComponent(Button);
      if (!btn.interactable) return;
      if ((button.name == "btn_message")) {
         GlobalUserItem.TDOnEvent("login_mobile_OTP_click","LoginLayer")
         var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
         if (!btn_message.interactable) {
            return;
         }
         if (ButtonClickManager.enableClick) {
            ButtonClickManager.updateTimeLimit(2000);
         } else {
            log("dianjiguoduo");
            return;
         }
         //发送短信验证
         var edit_account = this.node_PhoneLogin.getChildByName("editbox_account").getComponent(EditBox);
         var length = edit_account.string.length;

         let tpLength = Number(GlobalLanText.getStr("public_phonelength_str"))
         if (length !=tpLength ) {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str1"));
            return;
         }
         if(GlobalLanText.getLanguage() == "India"){
            let retM = edit_account.string.match(/[6-9]\d{9}/)
            if(!retM){
               ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str1"));
                return
            }
        }
         var account = GlobalLanText.getStr("accountLayer_string2") + edit_account.string;

         // this.onGetMessageCode(Number(account), function () {
         //    this.onSendMSG_BigFun();
         // }.bind(this));
         // HttpMgr.getInstance().onGetMessageCode(Number(account), function () {
         //    this.onSendMSG_BigFun();
         // }.bind(this));

         var self = this;
         // let accountStr = "8790071998"
         let accountStr = edit_account.string;
         HttpMgr.getInstance().sendGetOptCode(accountStr, ()=>{
            self.onSendMSG_BigFun();
         })

      }
      // else if ((button.target == this.btn_Phonelogin.node)) {
      else if ((button.name == "btn_phoneLogin")) {
         //发送注册
         //获取参数
         log("[btn_phoneLogin]")
         GlobalUserItem.TDOnEvent("login_mobile_login_click");
         if(!this.isSelectPolicy()){
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str2"));
            return
         }

         var edit_account = this.node_PhoneLogin.getChildByName("editbox_account").getComponent(EditBox);
         var edit_sign = this.node_PhoneLogin.getChildByName("editbox_sign").getComponent(EditBox);

         if (edit_account.string == "" || edit_sign.string == "") {
            ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("accountLayer_str3"));
            return
         }
         let tpLength = Number(GlobalLanText.getStr("public_phonelength_str"))
         var aclength = edit_account.string.length;
         if (aclength != tpLength) {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str1"));
            return;
         }
         let reg = new RegExp("^[0-9]+$");
         var numberzz = reg.test(edit_account.string);
         if(!numberzz){
            ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("accountLayer_str4"));
            return;
         }

         if(edit_sign.string.length != 4){
            ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("bdphoneLayer_str3"));
            return;
         }

         var account = edit_account.string;
         SceneManager.getInstance().showWaitLayer(10)
         HttpMgr.getInstance().sendPhoneLogon(account, edit_sign.string, (err, data)=>{
            log("[sendPhoneLogon] err", err)
            log("[sendPhoneLogon] data", data)
            SceneManager.getInstance().hideWaitLayer();
            if(err == HttpMgrType.CorrectType){
               if(data.code == HttpMgrType.RetCode){
                  // self.enterPlazaNew(data)
                  // sava account
                  sys.localStorage.setItem('LoginPhone' + MultiPlatform.getInstance().getAndroidID(), account)
                  this.logon_Node.getComponent(LogonLayer).enterPlazaNew(data)
                  
               }else{
                  // 处理其他错误信息 todo

                  ExternalFun.getToastLayer().showToast(2, data.msg);
               }
            }else{
               ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str5"));
            }

         })
         

         //   phoneNumber=8790071998&channelCode=GEMIN1_REVIEW&smsCode=5544&machineID=21114B123E2121Eb71363CD1772125&devType=1&data=null(*)gpsadid(=)null(*)appsflyerUid(=)null&appKey=zhudi

         // 账号登录
         // LogonFrame.getInstance().onLogonFBProto(1)
         
         window.clearInterval(this.myVar);
         this.recoverOPT();
      }

   }

   onSendMSG_BigFun() {
      this.getCodeBack();
   }

   getCodeBack() {
      //按钮不可用60秒
      var btn_message = this.node_PhoneLogin.getChildByName("btn_message").getComponent(Button);
      btn_message.interactable = false;
      var label = this.node_PhoneLogin.getChildByName("OPT").getChildByName("Label").getComponent(Label);
      this.node_PhoneLogin.getChildByName("OPT").active = true;
      var sendTip = this.node_PhoneLogin.getChildByName("sendTip");
      sendTip.active = true;
      var timeTotle = 60;
      label.string = timeTotle + GlobalLanText.getStr("accountLayer_string3");
      window.clearInterval(this.myVar);
      var self = this;
      this.myVar = window.setInterval(function () {
         label.string = timeTotle + GlobalLanText.getStr("accountLayer_string3");
         timeTotle -= 1;
         if (0 == timeTotle) {
            label.string = GlobalLanText.getStr("accountLayer_string1")
            btn_message.interactable = true;
            self.node_PhoneLogin.getChildByName("OPT").active = false;
            sendTip.active = false;
            window.clearInterval(self.myVar);
         }
      }, 1000)
   }

   //请求短信验证
   // onGetMessageCode(PhoneNum: Number, back: Function = null) {
   //    log("发送短信验证--------->", PhoneNum);
   //    var url = PublicDefine.bigFuncWeburl;
   //    var action = Object.create(null);
   //    action.action = "sendsms";
   //    action.channelCode = GlobalUserItem.channelCode;
   //    action.mobile = PhoneNum;
   //    // action.codeType = 2;
   //    // action.packetname = GlobalUserItem.channelVersionCode;
   //    // action.appId = GlobalUserItem.bigFunAppid;

   //    var timestamp = new Date().getTime();
   //    action.timestamp = "" + timestamp;
   //    var tt = Object.create(null);
   //    tt.action = action.action;
   //    tt.channelCode = GlobalUserItem.channelCode;
   //    tt.mobile = action.mobile;
   //    tt.timestamp = action.timestamp;
   //    var sign = ExternalFun.getBigfunSin(tt);
   //    action.sign = sign;
   //    // GlobalUserItem.TDOnEvent("login_mobile_OTP_sent","LoginLayer")

   //    HttpMgr.getInstance().sendRequset_get(url, action, function (err, data) {
   //       if (err != null) return;
   //       var response = data;
   //       var responseJson = JSON.parse(response)
   //       if (responseJson.code) {
   //          if (responseJson.code == 500) {
   //             ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str6"));
   //          } else {
   //             ExternalFun.getToastLayer().showToast(2, responseJson.msg);
   //          }
   //       } else {
   //          GlobalUserItem.TDOnEvent("login_mobile _OTP_receive","LoginLayer")
   //          ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("accountLayer_str7"));
   //          if (back)
   //             back();

   //       }
   //    });
   // }

   onClickClose() {
      this.node.active = false;
   }
}

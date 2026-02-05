// // // import { AlertRW } from "../../../../Script/publicView/AlertRW";

// import { _decorator, Component, Label, EditBox, Node, Prefab, log, Toggle, Layout, sys, instantiate } from 'cc';
// const { ccclass, property } = _decorator;

// import { BaseFrame } from "../../../../Script/BaseFrame";
// import { AudioPlay } from "../../../../Script/External/AudioPlay";
// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// import { HallConfig } from "../../../../Script/External/HallConfig";
// import { HeadSprite } from "../../../../Script/External/HeadSprite";
// import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
// import { WindowAction, TYPE_WINDOW_ACTION } from "../../../../Script/External/WindowAction";
// import GameTool from "../../../../Script/Game/GameTool";
// import { CMD_Define } from "../../../../Script/Head/CMD_Define";
// import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// import { PublicDefine } from "../../../../Script/Model/PublicDefine";
// import SceneManager from "../../../../Script/Model/SceneManager";
// import { HttpMgr } from "../../../../Script/Net/HttpMgr";
// import { RecordItem } from "./RecordItem";
// import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

// @ccclass('WithdrawLayer')
// export class WithdrawLayer extends Component {
//    // @property(cc.Sprite)
//    // icon: cc.Sprite = null;
//    // @property(cc.Label)
//    // lab_name: cc.Label = null;
//    // @property(cc.EditBox)
//    // EditBox_PayID: cc.EditBox = null;
//     @property(Label)
//     lab_CashGold: Label | null = null;
//     @property(Label)
//     lab_UnCashGold: Label | null = null;
//     @property(Label)
//     lab_TotalGold: Label | null = null;
//     @property(Label)
//     lab_page: Label | null = null;
//     @property(Label)
//     lab_Withdraw: Label | null = null;
//     @property(EditBox)
//     EditBox_WithDraw: EditBox | null = null;
//     @property(EditBox)
//     EditBox_Email: EditBox | null = null;
//     @property(EditBox)
//     EditBox_account: EditBox | null = null;
//     @property(EditBox)
//     EditBox_upiaccount: EditBox | null = null;
    
//     @property(EditBox)
//     EditBox_Payeename: EditBox | null = null;
//     @property(EditBox)
//     EditBox_ifsc: EditBox | null = null;
//     @property(EditBox)
//     EditBox_Mobile: EditBox | null = null;
//     @property(Node)
//     detailContent: Node | null = null;
//     @property(Node)
//     detailItem: Node | null = null;
//     @property(Node)
//     ruleNode: Node | null = null;
//     @property(Node)
//     recordNode: Node | null = null;
//     @property(Node)
//     toggleContain: Node | null = null;
//     @property(Node)
//     payTMNode: Node | null = null;
//     @property(Node)
//     wrongNode: Node | null = null;
//     @property(Prefab)
//     infoNodePre: Prefab | null = null;
//     private curPageNum: number = 0;
//     private sizeNum: number = 8;
//     private details: Array<any> = [];
//     private layerType = 1;
//    // LIFE-CYCLE CALLBACKS:
//     onLoad () {
//         HttpMgr.getInstance().getupiandbank((code,data)=>{//此物有毒
//             log("fdsfazt",data);
//             if(!code){
//             }
//         })
//     }
//     onEnable() {
//         this.setRuleC();
//     }
//     setRuleC() {
//    //     var multi = `<size=30><color=#feff8f>${10}</c></size>`;
//    //     var min = `<size=30><color=#feff8f>₹${50}</c></size>`;
//    //     var max = `<size=30><color=#feff8f>₹${5000}</c></size>`;
//    //     var rate = `<size=30><color=#feff8f>${3}%</c></size>`;
//    //     var lab = `    1. Request any time,and payment done on the next day.
//    // 2. The withdrawal limit must be a multiple of ${multi}.
//    // 3. Single time withdrawal  Limit: Minimum amount ${min}   Maximum amount ${max}.
//    // 4. Withdrawal rate ${rate}.
//    // 5. Any questions,please  contact our customer service.`;
//    //     let lab_rule = this.ruleNode.getChildByName("lab_rule").getComponent(cc.RichText);
//    //     lab_rule.string = lab;
//     }
//     private _cashType = 1;
//     getCashType() {
//         for (var i = 0; i < this.toggleContain.children.length; i++) {
//             var child = this.toggleContain.children[i];
//             var toggle = child.getComponent(Toggle);
//             if (toggle.isChecked) return i;
//         }
//     }
//     private buttonState = false;
//     buttonLimit(){
//        // this.buttonState = true
//        // this.scheduleOnce(() => {
//        //    this.buttonState = false
//        // }, 0.3);
//    }
//     initEditBox() {
//         this.EditBox_WithDraw.node.on('editing-did-ended', this.onEditMoneyBoxChanged, this);
//         this.EditBox_account.node.on('editing-did-ended', this.onEditBoxChanged, this);
//         this.EditBox_ifsc.node.on('editing-did-ended', this.onEditFSCChanged, this);
//         this.EditBox_Mobile.node.on('editing-did-ended', this.onEditBoxChanged, this);
//         this.EditBox_Payeename.node.on('editing-did-ended', this.onEditNameBoxChanged, this);
//     }
//     setCurCashoutToggle(cashType) {
//        // var type = this.getCashType();
//        // var child = this.toggleContain.children[i];
//        // var toggle = child.getComponent(cc.Toggle);
//        // toggle.check();
//         this.EditBox_account.string = "";
//         this.EditBox_upiaccount.string = "";
//         if (cashType == 1) {
//             this.payTMNode.getChildByName("ifscNode").active = true;
//             this.payTMNode.getChildByName("accountNode").active = true;
//             this.payTMNode.getChildByName("UpiAccountNode").active = false;

//             this.payTMNode.getComponent(Layout).spacingY = 0;
//             this.payTMNode.getComponent(Layout).updateLayout();
//             let action = this._bankAccount;
//             if (this._bankAccount) {
//                 this.EditBox_account.string = action.payAccount;
//                 this.EditBox_Email.string = action.email;
//                 this.EditBox_Mobile.string = action.mobile;
//                 this.EditBox_Payeename.string = action.accountOwner;
//                 this.EditBox_ifsc.string = action.bankCode;
//             }
//         } else if (cashType == 2) {
//             this.payTMNode.getChildByName("ifscNode").active = false;
//             this.payTMNode.getChildByName("accountNode").active = false;
//             this.payTMNode.getChildByName("UpiAccountNode").active = true;

//             this.payTMNode.getComponent(Layout).spacingY = 40;
//             this.payTMNode.getComponent(Layout).updateLayout();
//             let action = this._upiAccount;
//             if (this._upiAccount) {
//                 this.EditBox_upiaccount.string = action.payAccount;
//                 this.EditBox_Email.string = action.email;
//                 this.EditBox_Mobile.string = action.mobile;
//             }
//         }
//     }
//     onClickToggle(event) {
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         if (event.target.name == "toggle_bank") {
//             this._cashType = 1;
//         } else if (event.target.name == "toggle_payTM") {
//             this._cashType = 2;
//         }else if (event.target.name == "toggle_UPI") {
//             this._cashType = 2;
//         }
//         this.setCurCashoutToggle(this._cashType);
//     }

//     private _upiAccount = null;
//     private _bankAccount = null;
//     private infoNode = null;
//     start() {
//         this.initInfo();
//         GlobalUserItem.TDOnEvent("cashout_open")

//         var nodeAction = this.node.getChildByName("nodeAction");
//         ExternalFun.getEventCenter().on("MSG_UPDATE_ACCOUNT", this.onUpdateGold, this);
//         BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_QUERY_INSURE_INFO);
//         this.initToggle();
//         try {
//             var upi = sys.localStorage.getItem("account_UPI");
//             var bank = sys.localStorage.getItem("account_bank");
//             this._upiAccount = upi ? JSON.parse(upi) : null;
//             this._bankAccount = bank ? JSON.parse(bank) : null;
//         } catch (e) {

//         }
//         this.setCurCashoutToggle(this._cashType);
//         WindowAction.getInstance().playAction(this.node, TYPE_WINDOW_ACTION.WINACTION_FADEIN);

//         log("sfew");
//         this.infoNode = instantiate(this.infoNodePre);
//         this.infoNode.parent = this.node;
//         this.initEditBox();
//     }
//     initToggle() {
//         for (var i = 0; i < this.toggleContain.children.length; i++) {
//             var toggle = this.toggleContain.children[i].getComponent(Toggle);
//             if (toggle) {
//                 var checkEventHandler = new Component.EventHandler();
//                 checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
//                 checkEventHandler.component = "WithdrawLayer"
//                 checkEventHandler.handler = "onClickToggle";
//                 checkEventHandler.customEventData = "";
//                 toggle.checkEvents.push(checkEventHandler);
//             }
//         }
//     }
//     onDisable(): void {
//         ExternalFun.getEventCenter().targetOff(this);
//     }
//     onUpdateGold() {
//         log("onUpdateGold");
//         this.initInfo();
//     }
//     initInfo() {
//        // this.lab_name.string = ExternalFun.stringEllipsis(GlobalUserItem.szNickName, 26, 200);
//        // HeadSprite.showHeadImg(this.icon.node, GlobalUserItem, true);
//         this.lab_CashGold.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(GlobalUserItem.lUserCashOut);
//         this.lab_UnCashGold.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(GlobalUserItem.lUserUnCashout);
//         this.lab_TotalGold.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(GlobalUserItem.lAllUserScore);

//         this.lab_Withdraw.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(GlobalUserItem.lUserCashOut);
//     }
// //    ////////////////////////click////////////////////
//     OnClickAllAmout() {
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         this.EditBox_WithDraw.string = GameTool.getGoldText(GlobalUserItem.lUserCashOut);
//     }
//     OnClickRule() {
//         AudioPlay.getInstance().playWindowSound(2);
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         this.ruleNode.active = true;
//     }
//     OnClickCloseRule() {
//         AudioPlay.getInstance().playWindowSound(0)
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         this.ruleNode.active = false;
//     }
//     onClickCloseRecord() {
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         AudioPlay.getInstance().playWindowSound(0);

//         this.recordNode.active = false;
//     }
//     OnClickRecord() {
//         AudioPlay.getInstance().playWindowSound(2);
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         this.recordNode.active = true;
//         this.curPageNum = 1;
//         this.getDetailD();
//     }
//     OnClickReturnLast() {
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//        //this.whthdraw2.active = false;
//         this.setLayerType(1);
//     }
//     OnClickClose() {
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//        // if(this.layerType == 1){
//        //     AudioPlay.getInstance().playWindowSound(0);
//        //     this.node.removeFromParent();
//        // }else{
//        //     this.setLayerType(1);
//        // }
//         WindowAction.getInstance().playAction(this.node, TYPE_WINDOW_ACTION.WINACTION_FADEOUT, function () {
//         AudioPlay.getInstance().playWindowSound(0);
//         this.node.removeFromParent();
//         }.bind(this));
//     }
//     OnClickRecordLeft() {
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         this.curPageNum--;
//         if (this.curPageNum < 0) {
//         this.curPageNum++;
//         return;
//         }

//         this.setPage(this.curPageNum);
//     }
//     OnClickRecordRight() {
//         if (this.buttonState == true) {
//             return;
//         }
//         this.buttonLimit()
//         this.curPageNum++;
//         var length = this.details.length;
//         var start = this.curPageNum * this.sizeNum;
//         if (start >= length) {
//         this.curPageNum--;
//         return;
//         }

//         this.setPage(this.curPageNum);
//     }
// //    //V 1.0.0.0
//     OnClickGain() {

//         if (this.buttonState == true) {
//         return;
//         }
//         this.buttonLimit()

//         AudioPlay.getInstance().playWindowSound(1);

//         if (this._cashType == 1) {
//             GlobalUserItem.TDOnEvent("cashout_bank_withdraw_click")

//             if (this.EditBox_ifsc.string == "" || this.EditBox_account.string == "") {
//                 ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str1"));
//                 return;
//             }
//             if (this.EditBox_ifsc.string.length != 11) {
//                 ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str2"));
//                 return;
//             }

//         } else {
//             GlobalUserItem.TDOnEvent("cashout_UPI_withdraw_click")

//             if (this.EditBox_upiaccount.string == "") {
//                 ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str1"));
//                 return;
//             }
//         }

//         var cashNum = parseInt(this.EditBox_WithDraw.string);
//         if (cashNum < 100 || cashNum > 20000) {
//             ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str3"));
//             return;
//         }
//         var selfCashNum = parseInt(this.lab_TotalGold.string.substr(1, this.lab_TotalGold.string.length));
//         if (selfCashNum < cashNum) {
//             ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str4"));
//             return;
//         }

//         var arr = this.EditBox_WithDraw.string.split(".");
//         if (arr.length >= 2 || cashNum % 10 != 0) {
//             ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str3"));
//             return;
//         }

//         if (this._cashType == 1) {
//             let reg = new RegExp("^[0-9]+$");
//             var isok = reg.test(this.EditBox_account.string);
//             if (!isok) {
//                 //paytm
//                 ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str5"));
//                 return;
//             }
//         }

//         let email = sys.localStorage.getItem("cashout_email");
//         let name = sys.localStorage.getItem("cashout_name");
//         let phone = sys.localStorage.getItem("cashout_phone");
//         let hidePhone = false;
//        // if (this._cashType != 1) {
//        //     hidePhone = true;
//        // }
//         this.infoNode.active = true;
//        // this.infoNode.getComponent(AlertRW).setEditString(email, name, phone, hidePhone)
//     }
//     public closeAlertRW() {

//     }
//     public onCLickOK(phone, email, name) {
//         this.OnClickOKSend2(phone, email, name);
//     }
//     OnClickOKSend2(phone: string, email: string, name: string) {
//         var url = PublicDefine.bigFuncWeburl;
//         var action = Object.create(null);
//         var instance = HttpMgr.getInstance();
//         action.action = "thirdout";
//         action.num = parseInt(this.EditBox_WithDraw.string);
//         action.GameUserToken = GlobalUserItem.szGameToken;
//         action.bcodetype = this._cashType;
//         instance.sendRequset_get(url, action, (err, data) => { 
//             var jdata = JSON.parse(data);
//             if (!jdata.code) {
//                 log(data);
//                 HallConfig.bHasCashOutDetail = true;
//                 // ExternalFun.getTipLayer().showTip("success", null, 1);
//                 ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("WithdrawLayer_str6"));

//                 // cc.sys.localStorage.setItem("payAccount",this.EditBox_PayID.string);
//                 if (this._cashType == 1) {
//                     sys.localStorage.setItem("account_bank", JSON.stringify(action));
//                     this._bankAccount = action;
//                 } else {
//                     sys.localStorage.setItem("account_UPI", JSON.stringify(action));
//                     this._upiAccount = action;
//                 }

//                 if (email) {
//                     sys.localStorage.setItem("cashout_email", email);
//                 }
//                 if (name) {
//                     sys.localStorage.setItem("cashout_name", name);
//                 }
//                 if (phone) {
//                     sys.localStorage.setItem("cashout_phone", phone);
//                 }
//                 //提现成功获取提现信息
//                 BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_QUERY_INSURE_INFO);
//             } else {
//                 ExternalFun.getTipLayer().showTip(jdata.msg, null, 1);
//             }

//         });
//         SceneManager.getInstance().hideWaitLayer();
//         return;


//         var url = PublicDefine.bigFuncWeburl;
//         var action = Object.create(null);
//         var instance = HttpMgr.getInstance();
//         log("cashout_v2");
//        // http://localhost:55940/interface.ashx?action=thirdout&num=100&bcodetype=1&GameUserToken=D8AB13DC990648139E4F4F7852D797D3
//         action.action = "cashout_v2";
//         action.GameUserToken = GlobalUserItem.szGameToken;
//         action.channelCode = GlobalUserItem.channelCode;
//         action.appId = GlobalUserItem.bigFunAppid;
//        /*0-越南momo 1-越南zalo 3-印度paytm 4-印度upi 5-印度BankTransfer 6-flinpay印尼 7-印度IMPS 8-印度NEFT 9-印度RTGS */
//        //action.payAccount = this.EditBox_PayID.string;
//         if ( this._cashType == 1) {
//         action.payAccount = this.EditBox_account.string;
//         } else {
//         action.payAccount = this.EditBox_upiaccount.string;
//         }

//         action.payAmount = parseInt(this.EditBox_WithDraw.string) ;
//         if (this._cashType == 1) {
//             var bankname = this.EditBox_Payeename.string;
//             var namezz = /^[0-9a-zA-Z\s]*$/g;
//             var isok = namezz.test(bankname);
//             if (isok && bankname.length <= 50) {
//                 log("fdsiok");
//             } else {
//                 ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("WithdrawLayer_str7"));
//                 return;
//             }

//             action.bankCode = this.EditBox_ifsc.string;
//             action.payType = 7;//通道
//         } else {
//             action.bankCode = "";
//             action.payType = 4;//通道
//         }
//         action.accountOwner = name;

//         var mobile = "";
//         mobile = phone;

//         action.mobile = mobile;
//        // action.email = this.EditBox_Email.string.trim();
//         action.email = email.trim();
//        // action.mobile = mobile.trim();
//         var timestamp = new Date().getTime();
//         action.timestamp = "" + timestamp;
//         action.attributedeviceidlist = GlobalUserItem.attributedeviceid + ";" + GlobalUserItem.TDattributedeviceid;

//         action.appId = GlobalUserItem.bigFunAppid;

//         var tt = Object.create(null);
//         tt.action = action.action;
//         tt.channelCode = GlobalUserItem.channelCode;
//         tt.payType = action.payType;
//         tt.payAccount = action.payAccount;
//         tt.payAmount = action.payAmount;
//         tt.timestamp = action.timestamp;


//         var sign = ExternalFun.getBigfunSin(tt);
//         action.sign = sign;
//         log("cashoutaction:", action);
//         SceneManager.getInstance().showWaitLayer(10, 1, "", function () {
//         ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithdrawLayer_str8"));
//         }.bind(this));
//         if (this._cashType == 1) {
//             GlobalUserItem.TDOnEvent("cashout_bank_submit_sucess")
//         } else {
//             GlobalUserItem.TDOnEvent("cashout_UPI_submit_sucess")
//         }

//         instance.sendRequset_get(url, action, (err, data) => {
//             var jdata = JSON.parse(data);
//             if (!jdata.code) {
//                 log(data);
//                 HallConfig.bHasCashOutDetail = true;
//                 // ExternalFun.getTipLayer().showTip("success", null, 1);
//                 ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("WithdrawLayer_str6"));

//                 // cc.sys.localStorage.setItem("payAccount",this.EditBox_PayID.string);
//                 if (this._cashType == 1) {
//                     sys.localStorage.setItem("account_bank", JSON.stringify(action));
//                     this._bankAccount = action;
//                 } else {
//                     sys.localStorage.setItem("account_UPI", JSON.stringify(action));
//                     this._upiAccount = action;
//                 }

//                 if (email) {
//                     sys.localStorage.setItem("cashout_email", email);
//                 }
//                 if (name) {
//                     sys.localStorage.setItem("cashout_name", name);
//                 }
//                 if (phone) {
//                     sys.localStorage.setItem("cashout_phone", phone);
//                 }
//                 //提现成功获取提现信息
//                 BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_QUERY_INSURE_INFO);
//             } else {
//                 ExternalFun.getTipLayer().showTip(jdata.msg, null, 1);
//             }

//         });
//        // SceneManager.getInstance().hideWaitLayer();
//        // var mount = parseInt(this.EditBox_WithDraw.string);
//        // MultiPlatform.getUMEvent().UMAppEvent("WithdrawalSubmit", "" + mount);
//        // MultiPlatform.getUMEvent().UMAppGameEventBuy("WithdrawalSubmit", mount);
//     }
//     setLayerType(type) {
//         this.layerType = type;
//        // if (this.layerType == 1) {
//        //     this.whthdraw1.active = true;
//        //     this.whthdraw2.active = false;
//        // } else if (this.layerType == 2) {
//        //     this.whthdraw1.active = false;
//        //     this.whthdraw2.active = true;
//        // }
//     }
//     OnClickOpenWithDrawDetail() {
//        // this.whthdraw1.active = false;
//        // this.whthdraw2.active = true;
//         this.setLayerType(2);
//         this.lab_Withdraw.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(GlobalUserItem.lUserCashOut);
//         var cashNun = parseInt(GameTool.getGoldText(GlobalUserItem.lUserCashOut));
//         this.EditBox_WithDraw.string = "" + cashNun;
//        // var ptmAccount = cc.sys.localStorage.getItem("payAccount");
//        // this.EditBox_PayID.string = ptmAccount?""+ptmAccount:"";
//     }
//     OnClickCloseWithDrawDetail() {
//         this.setLayerType(1);
//        //this.whthdraw2.active = false;
//        //this.whthdraw1.active = true;
//     }
// //    /////////////////////////////////////
//     setPage(num) {
//         this.curPageNum = num;
//         this.changePage();
//     }
//     changePage() {
//         this.detailContent.removeAllChildren();
//        // var start = this.curPageNum*this.sizeNum;
//        // var nextNum = (this.curPageNum+1)*this.sizeNum;
//        // var end = nextNum>this.details.length?(this.details.length):nextNum;

//         var start = 0;
//         var end = this.details.length
//         for (var i = start; i < end; i++) {
//         var pre = instantiate(this.detailItem);
//         pre.active = true;
//         pre.x = 0;   //此物有毒
//         this.detailContent.addChild(pre);
//         pre.getComponent(RecordItem).initData(this.details[i],function (wrong,pos) { //此物有毒
//         log("showWorng3",pos)

//         this.wrongNode.active = true;
//         if (pos.y  > 300) {
//             this.wrongNode.setPosition(315,pos.y-425)
//             this.wrongNode.getChildByName("sprite").scaleY = 1;

//         } else {
//             this.wrongNode.setPosition(315,pos.y-310)
//             this.wrongNode.getChildByName("sprite").scaleY = -1;
//         }
//         this.wrongNode.getChildByName("label").getComponent(Label).string = wrong
//         }.bind(this));
//         }
//        // var length:number = this.details.length;
//        // var inc:number = length/this.sizeNum;
//        // var maxNum = parseInt(inc.toFixed(0))+1;
//        // this.lab_page.string = `${this.curPageNum+1}/${maxNum}`;
//     }
//     closeWrongNode(){
//         this.wrongNode.active = false;
//     }
// //    //流水记录
//     getDetailList(callback) {
//         var url = PublicDefine.bigFuncWeburl;
//         var action = Object.create(null);
//         var instance = HttpMgr.getInstance();
//         action.action = "cashrecord";
//         action.GameUserToken = GlobalUserItem.szGameToken;
//         action.channelCode = GlobalUserItem.channelCode;
//         action.appId = GlobalUserItem.bigFunAppid;
//         action.page = 1;
//         action.size = 64;
//         action.type = 1;//0充值 1提现
//         action.shareid = 801;//bigfun提现
//         var timestamp = new Date().getTime();
//         action.timestamp = "" + timestamp;
//         action.appId = GlobalUserItem.bigFunAppid;

//         var tt = Object.create(null);
//         tt.action = action.action;
//         tt.channelCode = GlobalUserItem.channelCode;
//         tt.timestamp = action.timestamp;
//         var sign = ExternalFun.getBigfunSin(tt);
//         action.sign = sign;

//         instance.sendRequset_get(url, action, (err, data) => { 
//         var jdata = JSON.parse(data);
//         if (!jdata.code) {
//             log(data);
//             callback(err, jdata.data.record);
//                 // this.details = data;
//                 // this.setPage(0);
//             } else {
//                 ExternalFun.getTipLayer().showTip(jdata.msg, null, 1);
//             }
//         });
//     }
//     async getDetailD() {
//         if (!HallConfig.bHasCashOutDetail) {
//         let data = await this.getDetailListPromise();
//         HallConfig.bHasCashOutDetail = true;
//         HallConfig.withdrawDetails = data;
//         }
//         log("getDetailD",HallConfig.withdrawDetails)
//         this.details = HallConfig.withdrawDetails;
//         this.setPage(0);
//     }
//     getDetailListPromise() {
//         return new Promise((resolve, reject) => {
//             this.getDetailList((err, data) => {

//                 resolve(data);
//             });
//         });
//     }
//     onEditMoneyBoxChanged(editbox) {
//         let str = "";
//         let reg = new RegExp("^[0-9]+$");
//         for (let i = 0; i < editbox.string.length; i++) {
//             if (reg.test(editbox.string.charAt(i))) {
//                 str += editbox.string.charAt(i);
//             }
//         }
//         log(str);
//         log(Number(str));
//         if (Number(str) < 100) {
//             str = "100"
//         } else if (Number(str) > 20000) {
//             str = "20000"
//         }
//         editbox.string = str;
//     }
//     onEditNameBoxChanged(editbox) {
//         let str = "";
//         let reg = new RegExp("^[a-zA-Z ]+$");
//         for (let i = 0; i < editbox.string.length; i++) {
//             if (reg.test(editbox.string.charAt(i))) {
//                 str += editbox.string.charAt(i);
//             }
//         }
//         log(str);
//         editbox.string = str;
//     }
//     onEditBoxChanged(editbox) {
//         let str = "";
//         let reg = new RegExp("^[0-9]+$");
//         for (let i = 0; i < editbox.string.length; i++) {
//             if (reg.test(editbox.string.charAt(i))) {
//                 str += editbox.string.charAt(i);
//             }
//         }
//         log(str);
//         editbox.string = str;
//     }
    
//     onEditFSCChanged(editbox) {
//         let str = "";
//        // let reg = new RegExp("^[0-9]+$");
//         let reg = new RegExp("^[0-9a-zA-Z]+$");
//         for (let i = 0; i < editbox.string.length; i++) {
//             if (reg.test(editbox.string.charAt(i))) {
//                 str += editbox.string.charAt(i);
//             }
//         }
//         log(str);
//         editbox.string = str;
//     }
// //    // update (dt) {}
// }

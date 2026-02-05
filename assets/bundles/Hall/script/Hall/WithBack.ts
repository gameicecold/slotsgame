import { _decorator, Component, Label, Node, Button, Prefab, ToggleContainer, log, instantiate, v3, Toggle, RichText, Sprite, Slider } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { TYPE_WINDOW_ACTION, WindowAction } from "../../../../Script/External/WindowAction";
import GameTool from "../../../../Script/Game/GameTool";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { ZZRule } from "../External/ZZRule";
import { RecordItem } from "./RecordItem";
import VerificationLayer from "./VerificationLayer";
import withBackItem from "./withBackItem";
import withdrawtip from "./withdrawtip";
import withBackDetailsBrazil from "./WithBackDetails_Brazil";
import WithBackDetailsIndonesia from "./WithBackDetails_Indonesia";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
// // withdraw 提现界面（wBodwithback.prefab）

@ccclass('WithBack')
export class WithBack extends Component {
    @property(Label)
    lbltotal: Label | null = null;
    @property(Label)
    lbltrans: Label | null = null;

    @property(Node)
    imgWligold: Node | null = null;
    @property(Label)
    lblTitletotal: Label | null = null;
    @property(Label)
    lblTitletrans: Label | null = null;
//    // @property(cc.Label)
//    // lblWtimes: cc.Label = null;
//    // 账号信息
    @property(Node)
    bankNode: Node | null = null;
//    // @property(cc.Node)
//    // upiNode: cc.Node = null;
    @property(Label)
    lbBankAcount: Label | null = null;

    @property(Label)
    lbBankAcount1: Label | null = null;
//    // @property(cc.Label)
//    // lbUpiAcount: cc.Label = null;
    @property(Button)
    addBankAcount: Button | null = null;
//    // @property(cc.Button)
//    // saveUpiAcount: cc.Button = null;
//    // @property(cc.Label)
//    // lblcentercnum: cc.Label = null;
    @property(Button)
    bruClose: Button | null = null;
    @property(Button)
    brurle: Button | null = null;
    @property(Button)
    closerule: Button | null = null;
    
    @property(Button)
    brurecord: Button | null = null;
    @property(Button)
    closerecord: Button | null = null;

    @property(Label)
    lbLcrib: Label | null = null;
    @property(Label)
    lbskzrt: Label | null = null;
    @property(Button)
    bruwithOk: Button | null = null;
    @property(Node)
    mruleN: Node | null = null;
    @property(RichText)
    lbDsktc: RichText | null = null;
    @property(Node)
    mrcord: Node | null = null;
   
    @property(Node)
    imgRrcordicon: Node | null = null;

    @property(Node)
    ziktldk: Node | null = null;
    @property(Label)
    lbTotalAout: Label | null = null;
    @property(Label)
    lbRecordTip: Label | null = null;

    @property(Node)
    inputN: Node | null = null;
    @property(Node)
    inputNBrazil: Node | null = null;
    @property(Node)
    inputNIndonesia: Node | null = null;
    @property(Node)
    BankInfoNode: Node | null = null;
//    // @property(cc.Node)
//    // UpiInfoNode: cc.Node = null;
    @property(Prefab)
    rechargeVip: Prefab | null = null;
    // @property(Prefab)
    // veriLayer: Prefab | null = null;
    @property(Node)
    uporlayer: Node | null = null;
    @property(Node)
    modle: Node | null = null;
    @property(ToggleContainer)
    uitogcontan: ToggleContainer | null = null;
    @property(Node)
    tnumcontan: Node | null = null;
    @property(Node)
    numbpreItem: Node | null = null;
   
    @property(Button)
    bcloseAdd: Button | null = null;
//    // @property(cc.Button)
//    // bsaveconf: cc.Button = null;
    
    @property(Label)
    lblstdec: Label | null = null;
    @property(Node)
    recont: Node | null = null;
    @property(Node)
    recordpreItem: Node | null = null;
    @property(Label)
    lbltotall2: Label | null = null;
//    // @property(cc.EditBox)
//    // eb_acc: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_Peename: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_Peename2: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_user: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_ifsc: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_upacc: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_Email: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_Mobile: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_pan: cc.EditBox = null;
//    // @property(cc.EditBox)
//    // eb_aad: cc.EditBox = null;
    @property(Node)
    withdrawTipNode:Node | null = null;

    @property(Node)
    rechargeNode:Node | null = null;

    @property(Label)
    lbrechargetitle: Label = null;

    @property(Node)
    BtnRechargeMax: Node = null;

    @property(Label)
    lbamount: Label = null;
    
    @property(Slider)
    selectMoneySlide: Slider = null;

    @property(Sprite)
    slideBg: Sprite = null;

    @property(Label)
    lbbaifenbi: Label = null;
//    // @property(cc.EditBox)
//    // eb_aonunt: cc.EditBox = null;
//    // 当前页签
    private _backType = "bank";
//    // 当前选中的提现金额
    private _curNum = 0;
//    // 提现信息
    private _withdrawInfo:any = null;
    protected onLoad(): void {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage()
        this.addEvent();
    }
    
    start () {
        this.lbbaifenbi.node.active = false
        this._withdrawInfo = HallHttpDataMgr.getInstance().withdrawInfo;
       // this._withdrawInfo.totalBalanace = 170.5
        let aa = this.isTable(this._withdrawInfo)
        if(this.isTable(this._withdrawInfo) == false){
            this.requestData()
        } else{
            // 初始化信息
            this.initInfo();
            // 设置提现按钮显示
            this.setWithdrawSlider()
            //this.setWithdrawBtnList();
       
            // 初始化页签事件
            // this.initcontain();
            // 设置页签显示
            // this.showPageInfo();
        }

        // AudioPlay.getInstance().playEffectCanStop("sound/other/withdraw")
    }
    
    isTable(value: any): value is Record<string, any> {
        return typeof value === 'object' && value !== null;
    }
    setWithdrawSlider(){
        this.selectMoneySlide.progress = 0
        this.slideBg.fillRange = 0;
        this.lbbaifenbi.string = "0.00%"
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
        AudioPlay.getInstance().stopEffect1()
    }
    initLanguage(){
        if(GlobalLanText.getLanguage() == "Indonesia"){
            let lbltransPos = this.lbltrans.node.getPosition()
            this.lbltrans.node.setPosition(v3(lbltransPos.x-30 ,lbltransPos.y,lbltransPos.z))
        }else if(GlobalLanText.getLanguage() == "Brazil"){
            this.brurle.node.active = false
        }
    }
    initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"WithBack")
        let gdbackLay1 = this.node.getChildByName("nodeAction").getChildByName("gdbackLay1")
      
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,gdbackLay1.getChildByName("wbadiuckbg").getComponent(Sprite))
        //标题
        let url_1 = url_newwith + "withdraw_title_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,gdbackLay1.getChildByName("withdraw_title_1").getComponent(Sprite))
        //记录按钮
        let url_2 = url_newwith + "WithdrawRucord.png"  
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.brurecord.node.getChildByName("Background").getComponent(Sprite))
        //金币图标
        let url_3 = url_commonnew + "common_coin.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.imgWligold.getComponent(Sprite))
        //bank
        let url_4 = url_newwith + "withdraw_page_btn_1_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.uitogcontan.node.getChildByName("withdraw_page_btn_1_2").getComponent(Sprite))
        //填写信息按钮
        let url_5 = url_newwith + "BankAccount.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.addBankAcount.node.getChildByName("Background").getComponent(Sprite)) 
        //提现
        let url_6 = url_newwith + "Withdraw_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.bruwithOk.node.getChildByName("Background").getComponent(Sprite)) 
        //规则
        let url_7 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7,this.mruleN.getChildByName("bg").getComponent(Sprite))  
        //
        let url_8 = url_newwith + "withdraw_title_4.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8,this.mruleN.getChildByName("withdraw_title_4").getComponent(Sprite))  
        //
        let url_9 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9,this.mrcord.getChildByName("bg").getComponent(Sprite))  
        //
        let url_10 = url_newwith + "withdraw_title_3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10,this.mrcord.getChildByName("withdraw_title_3").getComponent(Sprite))  
        //
        let url_11 = url_commonnew + "common_coin.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_11,this.imgRrcordicon.getComponent(Sprite))  
        //
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_11,this.slideBg.node.getChildByName("Handle").getComponent(Sprite))  
        this.slideBg.node.getChildByName("Handle").setScale(v3(1.2,1.2,1.2))

       // let url_12 = url_commonnew + "common_coin.png" 
        let url_12 = url_newwith + "btn_max.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_12,this.BtnRechargeMax.getChildByName("Background").getComponent(Sprite))  
        
       
    }
    // 注册监听
    addEvent()
    {
        this.bruClose.node.on(Node.EventType.TOUCH_END, this.onCkClose, this);
        this.brurle.node.on(Node.EventType.TOUCH_END, this.onCkRule, this);
        this.closerule.node.on(Node.EventType.TOUCH_END, this.OnClickCloseRule, this);   
        this.brurecord.node.on(Node.EventType.TOUCH_END, this.onCkRecord, this);
        this.closerecord.node.on(Node.EventType.TOUCH_END, this.onClickCloseRecord, this);
        this.bruwithOk.node.on(Node.EventType.TOUCH_END, this.onCkOK, this);
        this.addBankAcount.node.on(Node.EventType.TOUCH_END, this.onCkSvBk, this);
//        // this.saveUpiAcount.node.on(cc.Node.EventType.TOUCH_END, this.onCkSvUP, this);
        this.bcloseAdd.node.on(Node.EventType.TOUCH_END, this.oncloseAdd, this);  
        this.selectMoneySlide.node.on('slide', this.onClickSlide, this)
        this.BtnRechargeMax.on(Node.EventType.TOUCH_END, this.onRechargeMax, this);  
//        // this.bsaveconf.node.on(cc.Node.EventType.TOUCH_END, this.onSvConf, this);
        ExternalFun.getEventCenter().on("UPDATE_WITHDRAW", this.requestData, this);
        ExternalFun.getEventCenter().on("CLOSE_BANK_INFO", this.oncloseAdd, this);
        ExternalFun.getEventCenter().on("WITH_DRAW_BACK_OK", this.sendWithdraw, this);
    }
//    // 初始化信息
    initInfo() {
        log("[initInfo] _withdrawInfo", this._withdrawInfo)
        //绑定过不显示
        if(this._withdrawInfo.bindWithdrawalsState && this._withdrawInfo.accountsInfoBindWithdrawals){
            let bInfo = this._withdrawInfo.accountsInfoBindWithdrawals;
            if(bInfo.accountNumber != ""){
                this.addBankAcount.node.active = false
            }
        }
        if(GlobalLanText.getLanguage() == "Indonesia"){
            this.lbltotal.string = ""+ ExternalFun.formatNumber(Number(this._withdrawInfo.totalBalanace));
            this.lbltrans.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(this._withdrawInfo.rakeback));
        }else{
            this.lbltotal.string = ""+ GameTool.getGoldText(Number(this._withdrawInfo.totalBalanace));
            this.lbltrans.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(Number(this._withdrawInfo.rakeback));
        }
       
        this.lblTitletotal.string = GlobalLanText.getStr("WithBack_uiStr1")
        this.lblTitletrans.string = GlobalLanText.getStr("WithBack_uiStr2")
        this.lbLcrib.string = GlobalLanText.getStr("WithBack_uiStr4")
        this.lbBankAcount1.string = GlobalLanText.getStr("WithBack_uiStr5")
        this.lbskzrt.string = GlobalLanText.getStr("WithBack_uiStr6")
        this.lbDsktc.string = GlobalLanText.getStr("WithBack_uiStr7")
        for(let i =1 ;i < 5;i++){
            let num1 = i + 7
            this.ziktldk.getChildByName("zltp"+i).getComponent(Label).string = GlobalLanText.getStr("WithBack_uiStr"+num1)
        }
        this.lbTotalAout.string = GlobalLanText.getStr("WithBack_uiStr12")
        this.lbRecordTip.string = GlobalLanText.getStr("WithBack_uiStr13")

       // 更新玩家金币
        if (this._withdrawInfo.totalBalanace != null)
        {
            GlobalUserItem.lUserScore = Number(this._withdrawInfo.totalBalanace);
            // 通知更新金币 
            ExternalFun.getEventCenter().emit("UPDATE_GOLD");
        }

       // 提现剩余次数
       // if (this._withdrawInfo.times)
       // {
       //     this.lblWtimes.string = `Withdraw(${this._withdrawInfo.times})`;
       // }

       // 显示银行账号
        let accountNo = GlobalLanText.getStr("WithBack_uiStr3") //"No bank card account";
        if (this._withdrawInfo.bindWithdrawalsState)
        {
        accountNo = this._withdrawInfo.accountsInfoBindWithdrawals.accountNumber + "";
        if(accountNo.length >= 9){
        accountNo = accountNo.substring(0,4) + "****" + accountNo.substring(accountNo.length, accountNo.length-4);
        }
        }
        this.lbBankAcount.string = "" + accountNo;

        // lbrechargetitle
        this.lbrechargetitle.string = ""+GlobalLanText.getStr("WithBack_uiStr14")

       // 显示upi信息
       // let upiNo = "no card account";
       // let pTemp = this._withdrawInfo.accountsInfoBindWithdrawals
       // if (pTemp && pTemp.upiAccount && typeof pTemp.upiAccount == "string")
       // {
       //     upiNo = pTemp.upiAccount;
       // }
       // this.lbUpiAcount.string = "" + upiNo;
    }
//    // 创建提现按钮列表
    setWithdrawBtnList(){
        this.tnumcontan.removeAllChildren();
        
       // var amounts = [200,500,1000,2000,5000,10000];
        var amounts = this._withdrawInfo.amounts;
        if (amounts.length <= 0)
        {
            log("[setWithdrawBtnList] not found amounts")
            return;
        }

        this._curNum = parseInt(amounts[0]);

        for(let i=0; i< amounts.length; i++) {
        if (!amounts[i]) continue;
           // 创建提现金额的按钮
        var pItem = instantiate(this.numbpreItem);
        pItem.active = true;
        pItem.setPosition(v3(0))
        this.tnumcontan.addChild(pItem);
        pItem["idx"] = amounts[i];
        pItem.getComponent(withBackItem).setText(amounts[i]); //"/" + amounts[i]
        pItem.on(Node.EventType.TOUCH_END, this.OntgNum, this)
        if(this._curNum == amounts[i]){
            pItem.getComponent(withBackItem).setSelectState(true)
        }else{
            pItem.getComponent(withBackItem).setSelectState(false)
        }
           // 按钮注册事件
           // var tog = pItem.getComponent(cc.Toggle);
           // if (tog) {
           //     var checkEventHandler = new cc.Component.EventHandler();
           //     checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
           //     checkEventHandler.component = "WithBack"
           //     checkEventHandler.handler = "OntgNum";
           //     checkEventHandler.customEventData = "";
           //     tog.checkEvents.push(checkEventHandler);
           // }
           // // 按钮文字
           // var lb = pItem.getChildByName("Background").getChildByName("lcont").getComponent(cc.Label);
           // lb.string = "RS"+GlobalUserItem.getCurrentTagStr() + amounts[i];
           // var lb2 = pItem.getChildByName("checkmark").getChildByName("lcont").getComponent(cc.Label);
           // lb2.string = "RS"+GlobalUserItem.getCurrentTagStr() + amounts[i];
        }
    }
    initcontain(){
        for (let i = 0; i < this.uitogcontan.node.children.length; i++) { 
            var tg = this.uitogcontan.node.children[i].getComponent(Toggle);
            if (tg) {
                var checkEventHandler = new Component.EventHandler();
                checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
                checkEventHandler.component = "WithBack"
                checkEventHandler.handler = "OntgType";
                checkEventHandler.customEventData = "";
                tg.checkEvents.push(checkEventHandler);
            }
        }

       //不显示upi提现
        if (GlobalUserItem.bOpenUpi == false){
        this.uitogcontan.node.children[1].active = false
        }

       // 显示初始页签内容
        this._backType = "bank";
        this.showPageInfo();
    }
//    // 页签按钮实现
    OntgType(event){
        if (event.target.name == "toggle1") {
            this._backType = "bank";
        } else if (event.target.name == "toggle2") {
            this._backType = "upi";
        }
       // 页签对应显示
        this.showPageInfo();
    }
//    // 页签对应显示
    showPageInfo(){
       // if(this._backType == "bank"){
       //     this.bankNode.active = true;
       //     this.upiNode.active = false;
       // }else if(this._backType == "upi"){
       //     this.bankNode.active = false;
       //     this.upiNode.active = true;
       // }
    }
//    // 设置提现记录
    setRecordList(){
        log("setRecordList");

        this.lbltotall2.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(Number(this._withdrawInfo.historyBalance))
       // 设置列表
        let list = this._withdrawInfo.bills;
       // 删除多余的列表项
       // test
       // list = [
       //     {time:"2021-02-04 10:03", accountNo:"1234567890988",amount:"100.00", status:"success"},
       //     {time:"2021-02-04 10:03", accountNo:"1234567890988",amount:"100.00", status:"success"},
       //     {time:"2021-02-04 10:03", accountNo:"1234567890988",amount:"100.00", status:"success"},
       // ]
        for (let index = 0; index < this.recont.children.length; index++) {
            this.recont.children[index].active = false;
        }

       // 设置列表项
        for(let i=0; i<list.length; i++)
        {
            let pItem = null;
            if(this.recont.children.length > 0 && this.recont.children[i]){
                this.recont.children[i].active = true;
                pItem = this.recont.children[i];
            }else{
                pItem = instantiate(this.recordpreItem);
                pItem.active = true;
                pItem.setPosition(v3(0))
                this.recont.addChild(pItem);
            }
            pItem.getComponent(RecordItem).initRecord(list[i]);
        }
    }
//    // 请求提现信息
    requestData()
    {
        let self = this;
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/pay/bill";
        let nTime = Math.floor(new Date().getTime()/1000);
        let params = "userId=" + GlobalUserItem.dwUserID + "&time=" + nTime + "&signature=" + GlobalUserItem.getPaySignature(nTime);
		HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo) => {
            if (!err && pInfo && pInfo.data) {
                log("此物有毒 请求提现信息 requestData = ",JSON.stringify(pInfo) )
                // 存储信息
                HallHttpDataMgr.getInstance().withdrawInfo = pInfo.data;
                // 更新信息
                self._withdrawInfo = pInfo.data;
                self.initInfo();
                this.setWithdrawSlider()
            }
        })
    }

    // 请求提现
    sendWithdraw()
    {
        log("[sendWithdraw] this._curNum;", this._curNum)
        let self = this;
        let amount = this._curNum;
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/pay/fastWithdrawalsNew";
       // let pageIndex = this._backType == "bank" ? 0: 1;
        let params = "userId=" + GlobalUserItem.dwUserID + "&amount=" + amount + "&machineId=" + MultiPlatform.getInstance().getAndroidID()
        + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&cashOutType=0";
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();

            this.withdrawTipNode.active = false;
            if (!err)
            {
                if (pInfo.msg == "SUCCESS")
                {
                    ExternalFun.getToastLayer().showToast(1.5, pInfo.data);
                        // 请求提现信息
                    self.requestData();
                            // 重新打开该界面，弹框
            //             if not tolua.isnull(this) then
            //                 QueryExit:create(
            //                     msg,
            //                     function(bReTry)
            //                         self._scene:showWithDrawal()
            //                     end,
            //                     false
            //                 ):setCanTouchOutside(true):addTo(self, yl.MAX_INT)
            //             end
                }else{
                    if (String(pInfo.msg) == "666")
                    {
                        let message = GlobalLanText.getStr("withBack_str1")
                            // 重新打开该界面，弹框
            //                 QueryExit:create(
            //                     message,
            //                     function(bReTry)
            //                         self._scene:showWithDrawal()
            //                     end,
            //                     false
            //                 ):setCanTouchOutside(true):addTo(self, yl.MAX_INT)
                        ExternalFun.getToastLayer().showToast(1.5, message);
                    }else{
                        ExternalFun.getToastLayer().showToast(1.5, pInfo.msg);
                    }
                }
            }else{
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("withBack_str2"));
            }
        });

    }

   // 显示填银行信息的界面
    showAddBankInfo()
    {
        if(GlobalLanText.getLanguage() == "India"){
            this.inputN.active = true;
        }else if (GlobalLanText.getLanguage() == "Brazil"){
            this.inputNBrazil.active = true;
        }else if (GlobalLanText.getLanguage() == "Indonesia"){
            this.inputNIndonesia.active = true;
        }
        // this.modle.active = false;
        // this.setInputLayer("bank");
    }

//    // 设置填写信息界面信息
        // setInputLayer(type:string){
//        // this.bsaveconf["type"] = type;
//        // if(type == "bank"){
//        //     this.BankInfoNode.active = true;
//        //     this.UpiInfoNode.active = false;

//        //     let status = this._withdrawInfo.bindWithdrawalsState;
//        //     if(status){
//        //         let withdrawalsInfo = this._withdrawInfo.accountsInfoBindWithdrawals;
//        //         if (withdrawalsInfo)
//        //         {
//        //             this.eb_acc.string = withdrawalsInfo.accountNumber? String(withdrawalsInfo.accountNumber) : "";
//        //             this.eb_user.string = withdrawalsInfo.userName? String(withdrawalsInfo.userName) : "";
//        //             this.eb_ifsc.string = withdrawalsInfo.ifsccode? String(withdrawalsInfo.ifsccode) : "";
//        //             this.eb_Peename.string = withdrawalsInfo.bankName ? String(withdrawalsInfo.bankName) : "";
//        //             this.eb_Peename2.string = withdrawalsInfo.bankNameBranch ? String(withdrawalsInfo.bankNameBranch) : "";
//        //             this.eb_Email.string = withdrawalsInfo.email ? String(withdrawalsInfo.email) : "";
//        //             this.eb_Mobile.string = withdrawalsInfo.phoneNumber ? String(withdrawalsInfo.phoneNumber) : "";
//        //             this.eb_pan.string = withdrawalsInfo.panNo ? String(withdrawalsInfo.panNo) : "";
//        //             this.eb_aad.string = withdrawalsInfo.aadhaarNo ? String(withdrawalsInfo.aadhaarNo) : "";
//        //         }
//        //     }
//        // }else if(type == "upi"){
//        //     this.BankInfoNode.active = false;
//        //     this.UpiInfoNode.active = true;

//        //     let withdrawalsInfo = this._withdrawInfo.accountsInfoBindWithdrawals;
//        //     if (withdrawalsInfo && withdrawalsInfo.upiAccount && typeof withdrawalsInfo.upiAccount == "string")
//        //     {
//        //         this.eb_upacc.string = withdrawalsInfo.upiAccount;
//        //     }
//        // }
        // }

//    ////////////////////////////////////////////////
    OntgNum(event){
        log("OntgNum");
        var target = event.target;
        if(target["idx"] == this._curNum){
            log("OntgNum already select")
        return
        }
        for (let index = 0; index < this.tnumcontan.children.length; index++) {
            if(this.tnumcontan.children[index]["idx"] == this._curNum){
                this.tnumcontan.children[index].getComponent(withBackItem).setSelectState(false)
                break
            }
        }
        target.getComponent(withBackItem).setSelectState(true);
        this._curNum = target["idx"];
    }
    // 关闭按钮
    onCkClose(){
        WindowAction.getInstance().playAction(this.node, TYPE_WINDOW_ACTION.WINACTION_FADEOUT, function () {
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
        }.bind(this));
    }
    // 规则按钮的实现
    onCkRule(){
        AudioPlay.getInstance().playWindowSound(2);
        this.mruleN.active = true;
        this.modle.active = false;
    }
    // 关闭规则按钮的实现
    OnClickCloseRule() {
        AudioPlay.getInstance().playWindowSound(0);
        this.mruleN.active = false;
        this.modle.active = true;
    }
   // 打开记录按钮的实现
    onCkRecord(){
        AudioPlay.getInstance().playWindowSound(2);
        this.mrcord.active = true;
        this.modle.active = false;
        this.setRecordList();
    }
    // 关闭记录按钮的实现
    onClickCloseRecord() {
        AudioPlay.getInstance().playWindowSound(0);
        this.mrcord.active = false;
        this.modle.active = true;
    }
    // 提现按钮的实现
    onCkOK(){
        
        if(this._withdrawInfo.isFreeWithdraw == 1){ //1不可提 0可提 
            if (!GlobalUserItem.bFirstRecharge)
            {
                // 没有充值过
                let pVip = instantiate(this.rechargeVip);
                pVip.setPosition(v3(0,0,0));
                this.node.addChild(pVip);
                return;
            }
        }
     
        if(!GlobalUserItem.isBdPhone){
            ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
            this.node.removeFromParent()
            return
        }
        if (this._withdrawInfo.bindWithdrawalsState)
        {
            let amount = this._curNum;
            if(Number(amount)< Number(this._withdrawInfo.minWithdraw)){
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str17")+this._withdrawInfo.minWithdraw) 
                return
            }
            // if (Number(amount) == 0)
            // {
            //     ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str3"))
            //     return
            // }
            if(GlobalLanText.getLanguage() == "India"){
                if (Number(amount) > 10000){
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str4"));
                    return
                }
            }else if(GlobalLanText.getLanguage() == "Brazil"){
                if (Number(amount) > 20000){
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str4"));
                    return
                }
            }else if(GlobalLanText.getLanguage() == "Indonesia"){
                if (Number(amount) > 20000000){
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str4"));
                    return
                }
            }
           // if (Number(this._withdrawInfo.times) == 0 )
           // {
           //     let msg = GlobalLanText.getStr("WithBack_str1")
           //     ExternalFun.getToastLayer().showToast(1.5, msg);
           //     return
           // }

           // if (this._backType == "upi")
           // {
           //     let pTemp = this._withdrawInfo.accountsInfoBindWithdrawals;
           //     let isBindUpi = (pTemp!= null) && (pTemp.upiAccount != null) && (typeof pTemp.upiAccount == "string");
           //     if (!isBindUpi)
           //     {
           //         ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str5"));
           //         return
           //     }
           // }

           // this.showWithDrawTipNode(); //去掉前置
           // 请求提现
            this.sendWithdraw();
        }else{
           // 显示填写银行信息界面
            this.showAddBankInfo()
        }

    }
    showWithDrawTipNode(){
        this.withdrawTipNode.active = true;
        let handFee = 0
        if(this._withdrawInfo.cashNumber >= this._withdrawInfo.limitNumber){
            handFee = this._curNum*parseInt(this._withdrawInfo.afterCashRate)/100;
            this.withdrawTipNode.getComponent(withdrawtip).updateRateNum(this._withdrawInfo.afterCashRate)
        }else{
            handFee = this._curNum*parseInt(this._withdrawInfo.beforeCashRate)/100;
            this.withdrawTipNode.getComponent(withdrawtip).updateRateNum(this._withdrawInfo.afterCashRate, this._withdrawInfo.beforeCashRate)
        }

        this.withdrawTipNode.getComponent(withdrawtip).updateLbShow(this._curNum, handFee, (this._curNum+handFee))

    }

    // 存储银行信息按钮的实现
    onCkSvBk(){
        if(GlobalLanText.getLanguage() == "India"){
            if(!GlobalUserItem.isBdPhone){
                ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
                this.node.removeFromParent()
                return
            }
            this.inputN.active = true;
        }else if (GlobalLanText.getLanguage() == "Brazil"){
            this.inputNBrazil.active = true;
            this.inputNBrazil.getComponent(withBackDetailsBrazil).initInfo()
        }else if (GlobalLanText.getLanguage() == "Indonesia"){
            if(!GlobalUserItem.isBdPhone){
                ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
                this.node.removeFromParent()
                return
            }
            this.inputNIndonesia.active = true;
            this.inputNIndonesia.getComponent(WithBackDetailsIndonesia).initInfo()
        }
       // this.modle.active = false;
       // this.setInputLayer("bank");
    }
    // 存储银行信息按钮的实现
    onCkSvUP(){
       // this.inputN.active = true;
       // // this.modle.active = false;
       // this.setInputLayer("upi");  
    }
   // 关闭填写信息界面
    oncloseAdd(){
        this.inputN.active = false;
        this.modle.active = true;
    }
   // 存储填写的信息
    onSvConf(){
       // let param = "";
       // let phoneNum = "";
       // let type = this.bsaveconf["type"];
       // if(type == "bank") {
       //     if (this.eb_acc.string == "") {
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str6"));
       //         return;
       //     }
       //     var isfc = this.eb_ifsc.string.trim();
       //     if(isfc.length != 11&& this.eb_ifsc.string.length == 11){
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str7"));
       //         return;
       //     }
       //     if (isfc == "" || isfc.length != 11) {
       //         ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str8"));
       //         return;
       //     }
       //     if(!this.isEnableIfsc(isfc)){
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str9"));
       //         return;
       //     }


       //     if(this.eb_Peename.string == "" || this.eb_Peename2.string == ""
       //      || this.eb_user.string == "" || this.eb_pan.string == "" ||
       //       this.eb_aad.string == "" || this.eb_Mobile.string == ""){
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str10"));
       //         return;
       //     }

       //     let reg = new RegExp("^[0-9]+$");
       //     var isok = reg.test(this.eb_acc.string);
       //     if (!isok) {
       //         //paytm
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str11"));
       //         return;
       //     }

       //     let regphone = new RegExp("^[0-9]+$");
       //     var phonenum = this.eb_Mobile.string.trim();
       //     var isphoneok = regphone.test(phonenum);
       //     if(phonenum.length != 10 && this.eb_Mobile.string.length == 10){
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str12"));
       //         return;
       //     }
       //     if(!isphoneok || phonenum.length != 10){
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str13"));
       //         return;
       //     }

       //     var username = this.eb_user.string.trim();
       //     let regusername = new RegExp("^[a-zA-Z ]+$"); 
       //     var okusername = regusername.test(username);
       //     if(username.length<5){
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str14"));
       //         return;
       //     }else if(!okusername){
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str15"));
       //         return;
       //     }

       //     let reg2 = /^[a-zA-Z0-9]+([-_.][A-Za-zd]+)*@([a-zA-Z0-9]+[-.])+[A-Za-zd]{2,5}$/;
       //     var strcontent = this.eb_Email.string.trim();
       //     var idnex = strcontent.indexOf('com');
       //     var isok = reg2.test(strcontent);
       //     if (!isok || idnex < 0) {
       //         ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("WithBack_str16"));
       //         return;
       //     }
       //     param = "userId=" + GlobalUserItem.dwUserID + "&userName=" + this.eb_user.string.trim() + 
       //         "&accountNumber=" + this.eb_acc.string.trim() + "&bankName=" + this.eb_Peename.string.trim() +
       //         "&phoneNumber=" + this.eb_Mobile.string.trim() + "&panNo=" + this.eb_pan.string.trim() +
       //         "&IFSCCode=" + this.eb_ifsc.string.trim() + "&bankNameBranch=" + this.eb_Peename2.string.trim() +
       //         "&email=" + this.eb_Email.string.trim() + "&aadhaarNo=" + this.eb_aad.string.trim();
       //     phoneNum = this.eb_Mobile.string.trim();
       // } else {
       //     if (this.eb_upacc.string == "") {
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str10"));
       //         return;
       //     }
       //     let reg = new RegExp("^[0-9]+$");
       //     var isok = reg.test(this.eb_upacc.string);
       //     if (!isok) {
       //         //paytm
       //         ExternalFun.getToastLayer().showToast(1.5,  GlobalLanText.getStr("WithBack_str11"));
       //         return;
       //     }

       //     param = "userId=" + GlobalUserItem.dwUserID + "&upiAccount=" + this.eb_upacc.string.trim();
       // }

       // // 显示验证界面
       // let nType = (type == "bank") ? 1 : 2;
       // let pVeri = cc.instantiate(this.veriLayer);
       // pVeri.setPosition(cc.v2(0, 0));
       // this.node.addChild(pVeri);
       // let verScript = pVeri.getComponent(VerificationLayer);
       // verScript.initData(nType, param, phoneNum);
    }
    // 验证IFSC
    isEnableIfsc(ifsc:string){
        var mem = ifsc.substring(0,4);
        var bsik = ZZRule.caseBig(mem);

        var five = ifsc[4];
        if(five == "0" && bsik ){   
            return true;
        }
        return false;
    }
  //提现到最大
    onRechargeMax(){
        let TemptotalBalanace = Number(this._withdrawInfo.totalBalanace) 
        this.selectMoneySlide.progress = 1
        this.slideBg.fillRange = this.selectMoneySlide.progress;
        this.lbbaifenbi.string = "100%"
        if(TemptotalBalanace < 1){
            this._curNum = 0
            this.lbamount.string = "" + ExternalFun.formatNumber(Number(this._curNum)) ;
            return
        }

        this._curNum = parseInt(""+TemptotalBalanace)
        let curMoney = "" + this._curNum;
        if(GlobalLanText.getLanguage() == "India"){
            let curMoney = "" + this._curNum;
            if(this._curNum > 100 && this._curNum < 10000) {
                curMoney = curMoney.substring(0, curMoney.length - 2) + "00";
                this._curNum = parseInt(curMoney);
            }
        }else if(GlobalLanText.getLanguage() == "Brazil"){
            let curMoney = "" + this._curNum;
            // if (this._curNum > 10 && this._curNum < 1000) {
            //     curMoney = curMoney.substring(0, curMoney.length - 1) + "0";
            //     this._curNum = parseInt(curMoney);
            // } else if (this._curNum > 1000 && this._curNum < 10000) {
            //     curMoney = curMoney.substring(0, curMoney.length - 2) + "00";
            //     this._curNum = parseInt(curMoney);
            // }
        }else  if(GlobalLanText.getLanguage() == "Indonesia"){
            let curMoney = "" + this._curNum;
            if (this._curNum > 10 && this._curNum < 100) {
                curMoney = curMoney.substring(0, curMoney.length - 1) + "0";
                this._curNum = parseInt(curMoney);
            }else  if(this._curNum > 100 && this._curNum < 10000) {
                curMoney = curMoney.substring(0, curMoney.length - 2) + "00";
                this._curNum = parseInt(curMoney);
            }else if(this._curNum > 10000 && this._curNum < 100000000) {
                curMoney = curMoney.substring(0, curMoney.length - 3) + "000";
                this._curNum = parseInt(curMoney);
            }
        }
        this.lbamount.string = "" + this._curNum;
    }
     //滑动条
     onClickSlide() {
        let TemptotalBalanace = Number(this._withdrawInfo.totalBalanace) 
        this.slideBg.fillRange = this.selectMoneySlide.progress;
        this.lbbaifenbi.string = ""+(this.slideBg.fillRange*100).toFixed(2)+"%"

        TemptotalBalanace = parseInt(""+TemptotalBalanace)

        if(TemptotalBalanace < 1){
            this._curNum = 0
            this.lbamount.string = "" + this._curNum;
            log("此物有毒CCCCCCCCCCC ="+this._curNum)
            return
        }
        
        // log(" 当前进度变化 this.selectMoneySlide.progress = "+this.selectMoneySlide.progress)
        // log(" 当前进度变化 this.slideBg.fillRange = "+this.slideBg.fillRange)
        
        this._curNum = Math.floor( TemptotalBalanace * this.selectMoneySlide.progress);
        if(GlobalLanText.getLanguage() == "India"){
            let curMoney = "" + this._curNum;
            if (this._curNum > 10 && this._curNum < 100) {
                curMoney = curMoney.substring(0, curMoney.length - 1) + "0";
                this._curNum = parseInt(curMoney);
            }else  if(this._curNum > 100 && this._curNum < 10000) {
                curMoney = curMoney.substring(0, curMoney.length - 2) + "00";
                this._curNum = parseInt(curMoney);
            }
        }else if(GlobalLanText.getLanguage() == "Brazil"){
            let curMoney = "" + this._curNum;
        }else  if(GlobalLanText.getLanguage() == "Indonesia"){
            let curMoney = "" + this._curNum;
            if (this._curNum > 10 && this._curNum < 100) {
                curMoney = curMoney.substring(0, curMoney.length - 1) + "0";
                this._curNum = parseInt(curMoney);
            }else  if(this._curNum > 100 && this._curNum < 10000) {
                curMoney = curMoney.substring(0, curMoney.length - 2) + "00";
                this._curNum = parseInt(curMoney);
            }else if(this._curNum > 10000 && this._curNum < 100000000) {
                curMoney = curMoney.substring(0, curMoney.length - 3) + "000";
                this._curNum = parseInt(curMoney);
            }
        }
        // if(TemptotalBalanace < 100){
        //     let IntervalBfb = TemptotalBalanace/100
        //     let aa = Number(""+(this.slideBg.fillRange*100).toFixed(2))
        //     log("此物有毒AAAAAAAAAAAA ="+aa)
        //     log("此物有毒ccccccccccccc ="+IntervalBfb)
        //     if(IntervalBfb > (aa) && (aa) != 0){
        //         this._curNum = 1
        //         log("此物有毒BBBBBBBBB ="+aa)
        //     }
        // }
        if(this._curNum < 1 && Number(""+(this.slideBg.fillRange*100).toFixed(2)) > 0){
            this._curNum = 1
        }
        this.lbamount.string = "" + this._curNum;
    }
}

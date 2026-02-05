import { _decorator, Component, Node, ScrollView, Button, EditBox, Label, Prefab, instantiate, v3, log, sys, UITransform, size, Layout, Sprite, SpriteAtlas, assetManager } from 'cc';
const { ccclass, property } = _decorator;

// import { publicDecrypt } from "crypto";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { WindowAction, TYPE_WINDOW_ACTION } from "../../../../Script/External/WindowAction";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HallDataMgr, HallHttpDataMgr } from "../External/HallDataMgr";
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
// import { tagRechargeConfig } from "../Head/CMD_HallFrame";
import { ShoonepItem } from "./ShoonepItem";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import GameTool from 'db://assets/Script/Game/GameTool';

@ccclass('ShoonepNode')
export class ShoonepNode extends Component {

    @property(Node)
    nodeTop: Node | null = null;

    @property(Node)
    ksmItem: Node | null = null;    // 显示商品的组件
    @property(ScrollView)
    goodScroll: ScrollView | null = null; // 展示商品
    @property(Button)
    bQD: Button | null = null;
    @property(Node)
    imgTips: Node | null = null;
    @property(Node)
    imgTips_2: Node | null = null;
    @property(Node)
    modify: Node | null = null;
    @property(Node)
    imgAddChipBg: Node | null = null;
    @property(Node)
    imgAddChipBg_1: Node | null = null;
    @property(Button)
    bclosede: Button | null = null;
    @property(Node)
    shop_tip:Node | null = null;
    @property(Node)
    tip_layer:Node | null = null;
    @property(Label)
    tipLayerLb:Label | null = null;
//    // recharge info layer
    @property(Node)
    rInfoLayer:Node | null = null;
    @property(Node)
    rChargeClose:Node | null = null;

    @property(Label)
    rLbWarn:Label | null = null;
    @property(Label)
    rLbName:Label | null = null;
    @property(Label)
    rLbPhone:Label | null = null;
    @property(Label)
    rLbEmail:Label | null = null;

    @property(Node)
    rokBtn:Node | null = null;
    @property(EditBox)
    ruBox:EditBox | null = null;
    @property(EditBox)
    rpBox:EditBox | null = null
    
    @property(EditBox)
    reBox:EditBox | null = null
    @property(Label)
    lb_price:Label | null = null
    @property(Label)
    lb_bonus:Label | null = null
    @property(Label)
    lb_giveMoney:Label | null = null
    @property(Label)
    lb_oldPrice:Label | null = null
    @property(Node)
    shopRecord_btn:Node | null = null;
    // @property(Prefab)
    // shopRecordPre : Prefab | null = null;

    @property(Label)
    shopScore:Label = null
    // @property(SpriteAtlas)
    // goodsPicArr:SpriteAtlas = null;

    private curItemInfo = null;
    onLoad(){
        // if(GlobalLanText.getLoadRemoteSwitch()){
        //     this.initRemote()
        // }

        ExternalFun.getEventCenter().on("UPDATE_GOLD", this.onUpdataGold, this); 

        this.shopScore.string = GameTool.getGoldText2(GlobalUserItem.lUserScore);
    }
    
    onUpdataGold(){
        this.shopScore.string = GameTool.getGoldText2(GlobalUserItem.lUserScore);
    }

    start() {
        this.addEvent();
        this.initLanguage()
        this.createSconf()
        this.initRechargeInfo()

        // AudioPlay.getInstance().playEffectCanStop("sound/other/shopfirst")
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
        AudioPlay.getInstance().stopEffect1()
    }
    
    initRemote(){  
        // ExternalFun.delayDisplayWindow(this.node,"ShoonepNode")
        // let url_addchips = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/addchips/"
        // let url_1 = url_addchips+"addchip_title.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.nodeTop.getChildByName("addchip_title").getComponent(Sprite))
        // //
        // let url_2 =  url_addchips+"shop_icon.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.nodeTop.getChildByName("shop_icon").getComponent(Sprite)) 
        // //
        // let url_3 =  url_addchips+"reco.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.shopRecord_btn.getComponent(Sprite)) 
        // //
        // let url_4 =  url_addchips+"Add Cash.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.bQD.node.getChildByName("Add_Cash").getComponent(Sprite)) 

        // let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        // let url_5 =  url_commonnew+"common_bg_1.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.node.getChildByName("recharge_info").getChildByName("modify_bg").getComponent(Sprite)) 

        // let url_6 =  url_addchips+"RechargeInformation.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.node.getChildByName("recharge_info").getChildByName("RechargeInformation").getComponent(Sprite)) 
    }   
   // 初始化 事件
    addEvent() {
        this.bclosede.node.on(Node.EventType.TOUCH_END, this.onfweclose, this);
        this.bQD.node.on(Node.EventType.TOUCH_END, this.onClickPay, this);

        this.modify.on(Node.EventType.TOUCH_END, this.onClickModify, this)
        this.shop_tip.on(Node.EventType.TOUCH_START, this.showTipM, this);
        this.shop_tip.on(Node.EventType.TOUCH_END, this.showTipM1, this);

        this.rChargeClose.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.rokBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.shopRecord_btn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
    }

    showTipM(){
        this.tipLayerLb.string = GlobalLanText.getStr("ShoonepNode_uiStr1")
        this.tip_layer.active = true;
    }
    showTipM1(){
        this.tip_layer.active = false;
    }
    btnCallBack(event){
        let tag = event.target
        if(tag == this.rChargeClose){
            this.rInfoLayer.active = false

        }else if(tag == this.rokBtn){
            this.dealUserBindInfo()
        }else if(tag == this.shopRecord_btn){
            // var layer = instantiate(this.shopRecordPre);
            // this.node.addChild(layer);
            // layer.setPosition(v3(0, 0));
        }
    }
    //信息内容
    initRechargeInfo(){
        this.rLbWarn.string = GlobalLanText.getStr("ShoonepNode_uiStr2")
        this.rLbName.string = GlobalLanText.getStr("ShoonepNode_uiStr3")
        this.rLbPhone.string = GlobalLanText.getStr("ShoonepNode_uiStr4")
        this.rLbEmail.string = GlobalLanText.getStr("ShoonepNode_uiStr5")
        
        this.ruBox.placeholder = GlobalLanText.getStr("ShoonepNode_uiStr6")
        this.rpBox.placeholder = GlobalLanText.getStr("ShoonepNode_uiStr7")
        this.reBox.placeholder = GlobalLanText.getStr("ShoonepNode_uiStr8")
       //手机号长度
       this.rpBox.maxLength = Number(GlobalLanText.getStr("public_phonelength_str"))
    }
    initLanguage(){
        if(GlobalLanText.getLanguage() == "Brazil" || GlobalLanText.getLanguage() == "Indonesia"){
            let goodScrollPos = this.goodScroll.node.getPosition()
            this.goodScroll.node.setPosition(v3(goodScrollPos.x+70,goodScrollPos.y,goodScrollPos.z))
            this.goodScroll.node.getComponent(UITransform).setContentSize(size(1000,450))
            this.goodScroll.node.getChildByName("view").getComponent(UITransform).setContentSize(size(1000,450))
            this.goodScroll.content.getComponent(UITransform).setContentSize(size(980,20))
            this.goodScroll.content.getComponent(Layout).spacingX = 70

           // let modifyPos = this.modify.getPosition()
           // this.modify.setPosition(v3(modifyPos.x,modifyPos.y+50,modifyPos.z))

            this.lb_price.node.setPosition(v3(-410,-248, 0))
            this.lb_giveMoney.node.setPosition(v3(-150,-248,0))
            this.lb_oldPrice.node.setPosition(v3(133,-248,0))
            this.bQD.node.setPosition(v3(416,-243,0))
            this.modify.setPosition(v3(541,-106,0))
            this.lb_bonus.node.active = false
            this.imgTips.active = false
            this.imgTips_2.active = false
            this.shop_tip.active = false
            this.imgAddChipBg.active = true
            this.imgAddChipBg_1.active = false
       }else if(GlobalLanText.getLanguage() == "India"){
            this.imgAddChipBg.active = false
            this.imgAddChipBg_1.active = true
       }
    }
   // 商城组件
    createSconf() {
       // 清除 节点 组件
       this.goodScroll.content.removeAllChildren();

        let list = HallHttpDataMgr.getInstance().shopConfList;
        log("[createSconf] list", list)
        let hbd = assetManager.getBundle("Hall")
        for (let i = 0; i < list.length; i++) {
            var item = instantiate(this.ksmItem); // copy 组件
            item.active = true;

            var itemSp = item.getComponent(ShoonepItem);
            // item.setPosition(v2(300 * i - 450, 120))
            // if (i >= 4) {
            //     item.setPosition(v2(300 * (i - 4) - 450, -120))
            // }

            itemSp.setData(list[i], i + 1);// 注意 加一了
            let picStr = `newpic/shopitem/selamat_jb${i+1}`
            // itemSp.setGoodsPic(this.goodsPicArr.getSpriteFrame(`jinbi${i + 1}`))
            itemSp.setGoodsPic(ExternalFun.getSingleSpriteFrame(picStr, hbd))
            this.goodScroll.content.addChild(item);

            itemSp.setSelect(false);
            if(i == 0){
                itemSp.setSelect(true);
                this.curItemInfo = itemSp.getspData();
            }

            itemSp.setSelectFun(this.onClickSelect.bind(this)); // 设置点击事件
        }

        this.initdetial()
    }
   // 选择商品
    onClickSelect(target) {
       // 循环 找到 点击的商品
        for (var i = 0; i < this.goodScroll.content.children.length; i++) {
            var item = this.goodScroll.content.children[i]; // 所以这个理 也加一
            var itemSp = item.getComponent(ShoonepItem);
            // 判断是否是当前商品
            if (target == item) {
                // itemSp.setSelect(true);
                this.curItemInfo = itemSp.getspData();
                this.onClickPay()
                break
            } else {
                // itemSp.setSelect(false)
            }
        }

        this.initdetial()
    }
    initdetial(){
        this.lb_bonus.string = GlobalUserItem.getCurrentTagStr() + this.curItemInfo.bonus
        this.lb_price.string = GlobalUserItem.getCurrentTagStr()+ExternalFun.formatNumber(Number(this.curItemInfo.price))
        this.lb_giveMoney.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(this.curItemInfo.giveMoney))
        this.lb_oldPrice.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(this.curItemInfo.oldPrice))
    }
    payCash(data){
        SceneManager.getInstance().showWaitLayer(10);
       // 模拟充值
        if(PublicDefine.paysimulation){
            SceneManager.getInstance().hideWaitLayer();
            let params = []
            params.push("userId="+GlobalUserItem.dwUserID)
            params.push("price="+data.price)
            params.push("deviceId="+MultiPlatform.getInstance().getAndroidID())
            params.push("key="+GlobalUserItem.szDynamicPass)
            params.push("goodsId="+data.goodsId)

            // sys.openURL(GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction + "?" + params.join("&"));
            MultiPlatform.getInstance().onGetWebUrl(GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction + "?" + params.join("&"))
            return
        }
       // real pay

        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
        params.push("amount=" + data.price)
        params.push("goodsId=" + data.goodsId)

        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "pay/order/0", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                log("[payCash] info", info)
                if(info.msg == "SUCCESS"){
                    // sys.openURL(info.data.succeedUrl)
                    GlobalUserItem.isFromShopRecharge = true
                    this.node.removeFromParent()
                    MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl)
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg);
                }
            }else{
                log("[payCash not found info]")
            }
        })

    }
    //显示绑定信息
    onClickModify(){
        if(GlobalLanText.getLanguage() == "Brazil"){
            log("打开新的界面")
            SceneManager.getInstance().showWaitLayer(10);
            let params = []
            params.push("userId="+GlobalUserItem.dwUserID) 
            params.push("goodsId=" + "")
            HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "/pay/tp/isBindUserinfo", params.join("&"), (err, info)=>{
                SceneManager.getInstance().hideWaitLayer();
                if(!err && info && info.code == 200){
                    log("onClickPay info", info)
                    if(info.data.type == "true"){
                        if(info.data.info){
                            GlobalUserItem.shopModifyCPFInfo = info.data.info
                        }
                    }
                    if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME){
                        PersistRootMgr.getInstance().addLayer(HUITYPE.LAYER_SHOP_MODIFY)
                    }else{
                        ExternalFun.getEventCenter().emit("addShopModify");
                    }
                }else{
                    log("[not found isBindUserinfo]")
                    ExternalFun.getToastLayer().showToast(1.5, info.msg);
                }
            })
        }else{
            this.rInfoLayer.active = true
        }
    }
   // 购买商品
    onClickPay(event = null) {
        log("购买商品", this.curItemInfo);
        if(!this.curItemInfo)
        {
            log("onClickPay not found item")
            return
        }
        this.payCash(this.curItemInfo)
        return
        if(GlobalLanText.getLanguage() == "Indonesia"){ 
            this.payCash(this.curItemInfo)
        }else if(GlobalLanText.getLanguage() == "Brazil"){ 
             // check is binding phone
             SceneManager.getInstance().showWaitLayer(10);
             let params = []
             params.push("userId="+GlobalUserItem.dwUserID)
             params.push("goodsId=" + this.curItemInfo.goodsId)
             HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "/pay/tp/isBindUserinfo", params.join("&"), (err, info)=>{
                 SceneManager.getInstance().hideWaitLayer();
                 if(!err && info){
                    log("onClickPay info", info)
                    if(info.data.type == "false"){
                        if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME){
                            PersistRootMgr.getInstance().addLayer(HUITYPE.LAYER_SHOP_MODIFY)
                        }else{
                            ExternalFun.getEventCenter().emit("addShopModify");
                        }
                    }else{
                        this.payCash(this.curItemInfo)
                    }
                 }else{
                    log("[not found isBindUserinfo]")
                    ExternalFun.getToastLayer().showToast(1.5, info.msg);
                 }
             })
        }else{
            // check is binding phone
            SceneManager.getInstance().showWaitLayer(10);
            let params = []
            params.push("userId="+GlobalUserItem.dwUserID)
            params.push("goodsId=" + this.curItemInfo.goodsId)
            HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "/pay/tp/isBindUserinfo", params.join("&"), (err, info)=>{
                SceneManager.getInstance().hideWaitLayer();
                if(!err && info){
                    log("onClickPay info", info)
                    if(info.data.type == "false"){
                        this.rInfoLayer.active = true;
                    }else{
                        this.payCash(this.curItemInfo)
                    }
                }else{
                    log("[not found isBindUserinfo]")
                    // set userinfo
                   // this.rInfoLayer.active = true;
                   ExternalFun.getToastLayer().showToast(1.5, info.msg);
                }
            })
        }
        return

        let price = this.curItemInfo.cbPrice;
        let rechargeid = this.curItemInfo.cbCommodityID;
        if (price == null || price == 0)
        {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shoonepNode_str1"));
            return
        }

        if (PublicDefine.paysimulation == true)
        {
           // 模拟支付
            let paymentHttp = GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction + "?userId=" + GlobalUserItem.dwUserID +
            "&price=" + price + "&deviceId=" + MultiPlatform.getInstance().getAndroidID() + "&key=" + GlobalUserItem.szDynamicPass + "&goodsId="+ rechargeid;
            sys.openURL(paymentHttp)
        }else
        {
            SceneManager.getInstance().showWaitLayer(10);
            let callback = function(err, pInfo:any)
            {
                SceneManager.getInstance().hideWaitLayer();
                if (!err)
                {
                    let data = pInfo.data;
                    if (data.length > 1)
                        {
                       // 显示界面选择支付方式
                    }else if(data.length == 1)
                    {
                       // let payFailUrl = data[0].failedUrl
                       // let paySuccessUrl = data[0].succeedUrl
                        let machineId = MultiPlatform.getInstance().getAndroidID()
                        let paymentHttp = data[0].request + "?userId=" + GlobalUserItem.dwUserID + "&amount=" + price +
                        "&machineId=" + machineId + "&key=" + GlobalUserItem.szDynamicPass + "&goodsId=" + rechargeid;
                        if(sys.isBrowser){
                            sys.openURL(paymentHttp);
                        }else{
                            MultiPlatform.getInstance().onGetWebUrl(paymentHttp);
                        }
                    }
                }
            }
            let params = "userId=" + GlobalUserItem.dwUserID + "&appKey=" + MultiPlatform.getInstance().getAppKey_gust() + "&amount=" + price;
            HttpMgr.getInstance().sendPayInfo(params, callback)
        }
    }
   // 关闭当前窗口
    onfweclose() {
        WindowAction.getInstance().playAction(this.node, TYPE_WINDOW_ACTION.WINACTION_FADEOUT, function () {
            AudioPlay.getInstance().playWindowSound(0);
            // 刷新金币
            // this.refreshChipsIfChanged();
            // 刷新邮件
            this.refreshMail();
            this.node.removeFromParent();

            ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
        }.bind(this));
    }
   // 刷新金币
    refreshChipsIfChanged()
    {
        let callback = function(isSucc, score)
        {
            if (isSucc)
            {
                if (Number(score) != Number(GlobalUserItem.lUserScore))
                {
                   // 金币数有变动
                    GlobalUserItem.lUserScore = score;
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shoonepNode_str2"));
                   // 通知更新金币 
                    ExternalFun.getEventCenter().emit("UPDATE_GOLD");
                    ExternalFun.getEventCenter().emit("UPDATE_ACTIVITYS");
                }
            }
        }
        HttpMgr.getInstance().queryUserScoreInfo(callback);
    }
    dealUserBindInfo(){
        let userText = this.ruBox.string;
        let phoneNum = this.rpBox.string;
        let emailInfo = this.reBox.string.trim();

        if(userText == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shoonepNode_str3"));
            return
        }
        if(GlobalLanText.getLanguage() == "India"){
            if(phoneNum == "" || (!phoneNum.match(/[6-9]\d{9}/)) || phoneNum.length != 10){
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shoonepNode_str4"));
                return
            }
        }else if(GlobalLanText.getLanguage() == "Brazil"){
            if(phoneNum == "" || phoneNum.length != 11){
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shoonepNode_str4"));
                return
            }
        }else if(GlobalLanText.getLanguage() == "Indonesia"){
            if(phoneNum == "" || phoneNum.length != 11){
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shoonepNode_str4"));
                return
            }
        }
        
        phoneNum = GlobalLanText.getStr("shoonepNode_string1") + phoneNum;

        if(emailInfo.indexOf("@") == -1){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shoonepNode_str5"));
            return
        }

        emailInfo  = emailInfo.replace(/\s+/g, "")

        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("userEmail=" + emailInfo)
        params.push("userName=" + userText)
        params.push("userPhone=" + phoneNum)

        SceneManager.getInstance().showWaitLayer(10);

        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain +"/pay/bindUserInfo", params.join("&"),(err, info)=>{
            SceneManager.getInstance().hideWaitLayer();

            if(!err && info){
                if(info.code == 200){
                    this.rInfoLayer.active = false;
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shoonepNode_str6"));
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shoonepNode_str7"));
                }
            }
        } )
    }
   // 刷新邮件
    refreshMail()
    {
        ExternalFun.getEventCenter().emit("UPDATE_MAIL");
    }
}

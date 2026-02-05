
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { PlazaLayer } from "../Client/PlazaLayer";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { Button, Component, Label, _decorator, log,Node, Sprite, Material, builtinResMgr, v3 } from "cc";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
const {ccclass, property} = _decorator;

// 邀请界面(fareshareL.prefab)
@ccclass("ShareCinLayer")
export class ShareCinLayer extends Component {

    @property(Node)
    nodeBg: Node = null;

    @property(Button)
    bcpy: Button = null;
    @property(Button)
    bfce: Button = null;
    @property(Button)
    bwhats: Button = null;
    @property(Button)
    breclose: Button = null;
    @property(Button)
    brecustom: Button = null;
    @property(Button)
    breHisty: Button = null;
    @property(Button)
    breru1: Button = null;
    @property(Button)
    breru2: Button = null;
    @property(Button)
    breru3: Button = null;
    @property(Button)
    breru4: Button = null;
    // @property(Button)
    // breru5: Button = null;
    // @property(Button)
    // breru6: Button = null;
    @property(Button)
    bwithok: Button = null;
    @property(Button)
    closrule: Button = null;
    @property(Button)
    bclosHis: Button = null;
    

    @property(Node)
    ruleP: Node = null;
    @property(Node)
    hisPNode: Node = null;

    @property(Label)
    lblslink: Label = null;
    @property(Label)
    lblrewall: Label = null;
    @property(Label)
    lblrewrate: Label = null;

    @property(Label)
    lblrewrate1: Label = null;

    @property(Label)
    lblcashGet: Label = null;

    @property(Label)
    lblnewrfrals: Label = null;
    @property(Label)
    lblnewGet: Label = null;
    @property(Label)
    lbloldrfrals: Label = null;
    @property(Label)
    lbloldGet: Label = null;

    @property(Label)
    lblenableGet: Label = null;

    @property(Label)
    lblsharnum: Label = null;
    @property(Label)
    lblactivnum: Label = null;
    @property(Label)
    lblHisGain: Label = null;


    @property(Label)
    lbMiriArr: Label[] = []; 

    @property(Label)
    lbRpteArr: Label[] = []; 

    @property(Node)
    imgArr: Node[] = []; 

    // 邀请信息
    private _inviteInfo:any = null;
    // 分享的url
    private _url:string = "";

    // 点两次 才能触发到按钮 ？
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start () {
        this.initLanguage()
       
        this.hisPNode.active = false;
        this.addEvt();
        this._inviteInfo = HallHttpDataMgr.getInstance().inviteInfo;

        log("[sharecinLayer] start")
        this.initItems();
        this.initRuleInfo()
        // AudioPlay.getInstance().playEffectCanStop("sound/other/invite")
    }

    protected onDisable(): void {
        log("[sharecinLayer] onDisable")
        ExternalFun.getEventCenter().targetOff(this);
        AudioPlay.getInstance().stopEffect1()
    }
    protected onDestroy(): void {
        //ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage(){
        if(GlobalLanText.getLanguage() == "India" ){
            let lblcashGetPos = this.lblcashGet.node.getPosition()
            this.lblcashGet.node.setPosition(v3(lblcashGetPos.x-13,lblcashGetPos.y-3,lblcashGetPos.z))
        }else if(GlobalLanText.getLanguage() == "Brazil"){
            //默认位置
        }else if(GlobalLanText.getLanguage() == "Indonesia"){
            let titlewibalancePos =  this.lbMiriArr[8].node.getPosition()
            this.lbMiriArr[8].node.setPosition(v3(titlewibalancePos.x-50,titlewibalancePos.y,titlewibalancePos.z))

            let lblenableGetPos =  this.lblenableGet.node.getPosition()
            this.lblenableGet.node.setPosition(v3(lblenableGetPos.x-130,lblenableGetPos.y,lblenableGetPos.z))

            let lblrewratePos = this.lblrewrate.node.getPosition()
            this.lblrewrate.node.setPosition(v3(lblrewratePos.x-10,lblrewratePos.y,lblrewratePos.z))
        }
        //文字
        for(let i = 0; i < this.lbMiriArr.length;i++){
            let index = i+1
            this.lbMiriArr[i].string = GlobalLanText.getStr("shareCinLayer_uiStr"+index)
            if(GlobalLanText.getLanguage() == "Indonesia"){
                this.lbMiriArr[i].fontSize = 22
            }
        }
        for(let i = 0; i < 2;i++){
            let index = i+11
            this.lbRpteArr[i].string = GlobalLanText.getStr("ShareCinLayer_uiStr"+index)
        }

    }
    initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"ShareCinLayer")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_referrals = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/referrals/" 
        //
        let url_1 =  url_commonnew+"common_bg_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.nodeBg.getComponent(Sprite))
        //
        let url_2 = url_referrals+"pic_superstar_title.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.nodeBg.getChildByName("pic_superstar_title").getComponent(Sprite)) // 
        //
        let url_3 = url_referrals+"btn_superstar_history.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.breHisty.node.getChildByName("Background").getComponent(Sprite)) 
        //
        let url_4 = url_referrals+"btn_superstar_orange.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.bwithok.node.getChildByName("Background").getComponent(Sprite)) 
        //
        let url_5 = url_referrals+"btn_superstar_copylink.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.bcpy.node.getChildByName("Background").getComponent(Sprite)) 
        //
        let url_6 = url_referrals+"btn_superstar_ico01.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.imgArr[0].getComponent(Sprite)) 
        let url_7 = url_referrals+"btn_superstar_ico02.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7,this.imgArr[1].getComponent(Sprite)) 
        let url_8 = url_referrals+"pic_superstar_new.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8,this.imgArr[2].getComponent(Sprite)) 
        let url_9 = url_referrals+"pic_superstar_old.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9,this.imgArr[3].getComponent(Sprite)) 
        let url_10 = url_commonnew+"common_coin.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10,this.imgArr[4].getComponent(Sprite)) 
    }
    addEvt(){
        this.bcpy.node.on(Node.EventType.TOUCH_END, this.onckcp, this);
        this.bfce.node.on(Node.EventType.TOUCH_END, this.onfbw, this);
        this.bwhats.node.on(Node.EventType.TOUCH_END, this.onwahts, this);
        this.breclose.node.on(Node.EventType.TOUCH_END, this.clsoedk, this);
        this.brecustom.node.on(Node.EventType.TOUCH_END, this.oncustom, this);
        this.breHisty.node.on(Node.EventType.TOUCH_END, this.onHis, this);
        this.breru1.node.on(Node.EventType.TOUCH_END, this.onru, this);
        this.breru2.node.on(Node.EventType.TOUCH_END, this.onru, this);
        this.breru3.node.on(Node.EventType.TOUCH_END, this.onru, this);
        this.breru4.node.on(Node.EventType.TOUCH_END, this.onru, this);
        // this.breru5.node.on(Node.EventType.TOUCH_END, this.onru, this);
        // this.breru6.node.on(Node.EventType.TOUCH_END, this.onru, this);
        this.bwithok.node.on(Node.EventType.TOUCH_END, this.onwithok, this);
        this.closrule.node.on(Node.EventType.TOUCH_END, this.onclsoeRule, this);
        this.bclosHis.node.on(Node.EventType.TOUCH_END, this.onclsoeHis, this);

        // ExternalFun.getEventCenter().on("MSG_SHARE_WITHOUT_RESULT",this.shareResult,this);
    }

    shareResult(data){
        // ExternalFun.getToastLayer().showToast(2,data.szContent);
        // if(data.GetWithDraw == 0){
        // }else{
        //     HallFrame.getInstance().sendUserInfo();
        //     HallFrame.getInstance().sendShareL();
        // }
    }

    initRuleInfo(){
        let lbStr1 = this.ruleP.getChildByName("paic1").getChildByName("lblchair").getComponent(Label)
        let lamt = this._inviteInfo["invitationGiftConfig"]["limitAmount"]
        let lamt1 = this._inviteInfo["invitationGiftConfig"]["proportion"] + "%"
        lbStr1.string = GlobalLanText.getStr("shareCinLayer_string1")+`${ExternalFun.formatNumber(Number(lamt))}`+ GlobalLanText.getStr("shareCinLayer_string2")+ `${lamt1}`+GlobalLanText.getStr("shareCinLayer_string3")
    }
    // 初始化界面信息
    initItems(){
        this._url = this.createurl();
        this.lblslink.string = GlobalLanText.getStr("shareCinLayer_string4") + this._url;

        if (this._inviteInfo)
        {
            this.lblrewall.string = GlobalLanText.getStr("public_coin_str")+ExternalFun.formatNumber(Number(this._inviteInfo.firstInstallBonus))
            this.lblrewrate.string = this._inviteInfo.commissionRate
            this.lblrewrate1.string = GlobalLanText.getStr("ShareCinLayer_uiStr10")+this._inviteInfo.commissionRate + "%"
            this.lblcashGet.string = ExternalFun.formatNumber(Number(this._inviteInfo["invitationGiftConfig"]["limitAmount"])) 
            this.lblnewrfrals.string = ""+ ExternalFun.formatNumber(Number(this._inviteInfo.newReferrals))
            this.lblnewGet.string = GlobalUserItem.getCurrentTagStr()+ExternalFun.formatNumber(Number(this._inviteInfo.referralEarning))
            this.lbloldrfrals.string = ""+ExternalFun.formatNumber(Number(this._inviteInfo.activeUsers))
            this.lbloldGet.string = GlobalUserItem.getCurrentTagStr()+ExternalFun.formatNumber(Number(this._inviteInfo.commission))
            this.lblenableGet.string = ""+this._inviteInfo.balance; 
            this.lblsharnum.string = ""+ExternalFun.formatNumber(Number(this._inviteInfo.lifeTimeReferral))
            this.lblactivnum.string = ""+ExternalFun.formatNumber(Number(this._inviteInfo.effectTimePlayers))
            this.lblHisGain.string = GlobalUserItem.getCurrentTagStr()+ExternalFun.formatNumber(Number(this._inviteInfo.lifeTimeEarnings))
        }

        // 设置提现按钮状态
        this.setWithdrawBtnState(this._inviteInfo.balance);
    }

    // 创建分享的url
    createurl():string
    {
        // let channelid = MultiPlatform.getInstance().getChannelId();
        // channelid = (channelid.split("_"))[1];
        // if (this._inviteInfo.channelCode == null)
        // {
        //     channelid = this._inviteInfo.sharingCode + "_" + channelid;
        // }else{
        //     channelid = this._inviteInfo.sharingCode + "_" + this._inviteInfo.channelCode
        // }

        // let url = "http://www.xxx.com";
        // let adEventToken = GlobalUserItem.hallMainInfo.adEventToken;
        // if (adEventToken)
        // {
        //     if (adEventToken.share && adEventToken.share!="0")
        //     {
        //         url = "https://"+ adEventToken.enterGame + ".onelink.me/" + adEventToken.share + "?pid=" + channelid;
        //     }
        // }
        // let url = "https://6.6-c.cc/?d=" + GlobalUserItem.dwGameID
        let url =  GlobalUserItem.hallMainInfo.promotional_address + GlobalUserItem.dwGameID
        return url
    }

    // 设置提现按钮状态
    setWithdrawBtnState(balance:number)
    {
        if (balance == 0)
        {   
            
            this.bwithok.node.getChildByName("Background").getComponent(Sprite).customMaterial = builtinResMgr.get(`ui-sprite-gray-material`);
            this.bwithok.interactable = false;
        }
        else
        {
            this.bwithok.node.getChildByName("Background").getComponent(Sprite).customMaterial = builtinResMgr.get(`ui-sprite-material`);
            this.bwithok.interactable = true;
        }
    }

    // app分享获取
    getCashReferDaily(appsType:string)
    {
        let self = this;
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/share/app"
        let params = "userID=" + GlobalUserItem.dwUserID + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&machineId=" + MultiPlatform.getInstance().getAndroidID() + "&type=" + appsType;
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo)=>{
            if (!err){
                if (pInfo)
                {
                    if (pInfo.code == 200)
                    {
                        // 更新提现信息
                        let data = pInfo.data;
                        self.lblenableGet.string = ""+ data.balance; 
                        self.setWithdrawBtnState(data.balance)
                    }else{
                        if (typeof pInfo.msg == "string")
                        {
                            ExternalFun.getToastLayer().showToast(1.5, pInfo.msg)
                        }
                    }
                }
            }
        });
    }

    // facebook 分享按钮
    onfbw(){
        var content = `Join me in ${GlobalUserItem.gameName} and play to win more`;
        MultiPlatform.getInstance().FaceBookShareURL(this._url, content);
        this.getCashReferDaily("Facebook");
    }

    // whatsapp 分享按钮
    onwahts(){
        var content = `Join me in ${GlobalUserItem.gameName} and play to win more`;
        MultiPlatform.getInstance().WhatsAppShareURL(this._url, content);
        this.getCashReferDaily("Whatsapp");
        MultiPlatform.getInstance().setAFEvent("share_whats");  // 不知什么用
    }

    // copy 按钮
    onckcp(){
        MultiPlatform.getInstance().copyToClipboard(this._url);
        ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shareCinLayer_str1"));
        MultiPlatform.getInstance().setAFEvent("share_copy");  // 不知什么用
    }
    
    // 关闭按钮
    clsoedk(){
        this.node.removeFromParent();
    }

    // 客服按钮
    oncustom(){
        ExternalFun.getEventCenter().emit("MSG_SERVER");
    }

    // 交易历史按钮
    onHis(){
        log("onHis show ==========")
        this.hisPNode.active =true;
    }

    // 提现按钮
    onwithok()
    {
        if(!this.bwithok.interactable){
            log("[onwithok] un effect")
            return
        }
        let self = this;
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/bonus/withdrawals/transfer"
        let params = "userID=" + GlobalUserItem.dwUserID + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&machineId=" + MultiPlatform.getInstance().getAndroidID();
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo)=>{
            SceneManager.getInstance().hideWaitLayer();
            if (!err)
            {
                if (pInfo.code == 200)
                {
                    if (pInfo.data)
                    {
                        let data = pInfo.data;
                        // 更新提现信息
                        self.lblenableGet.string = "" + data.balance;
                        self.setWithdrawBtnState(data.balance)
                        ExternalFun.getEventCenter().emit("openwithd")
                    }
                }else
                {
                    ExternalFun.getToastLayer().showToast(1.5, pInfo.msg);
                }
            }
        })
    }

    // 帮助按钮
    onru(event){
        this.ruleP.parent.active = true;
        var target = event.target;
        var name:string = target.name;
        var last = name[name.length-1];
        var parent = this.ruleP;
        var index = parseInt(last);

        for(let i=0;i<parent.children.length;i++){
            var child = parent.children[i];
            if(i == index-1){
                child.active = true;
            }else{
                child.active = false;
            }
        }
    }

    // 关闭帮助按钮
    onclsoeRule(){
        log("[onclsoeRule]")
        this.ruleP.parent.active = false;
    }

    // 关闭历史记录按钮
    onclsoeHis(){
        this.hisPNode.active =false;
    }

}

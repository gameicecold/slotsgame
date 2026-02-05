
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HallDataMgr, HallHttpDataMgr } from "../External/HallDataMgr";
// import { HallFrame } from "../Model/HallFrame";
import { FreeShareItem } from "./FreeShareItem";

import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { PlazaLayer } from "../Client/PlazaLayer";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { Component, Label, _decorator, Node, RichText, Button, log, UITransform, instantiate } from "cc";
const {ccclass, property} = _decorator;

// free cash 平多多分享 （freeFyl.prefab）
@ccclass("FreeShare")
export class FreeShare extends Component {
    @property(Node)
    midcontent: Node = null;
    @property(Label)
    lblgNum: Label = null;
    @property(Label)
    lblgrule1: Label = null;
    @property(RichText)
    lblgrule2: RichText = null;
    // @property(Label)
    // lblgrule3: Label = null;
    @property(RichText)
    lblgdec: RichText = null;

    @property(Button)
    bgclose: Button = null;
    @property(Button)
    bgwith: Button = null;
    @property(Button)
    bginvt: Button = null;
    @property(Button)
    bcloseList: Button = null;
    

    @property(Node)
    ninvtNode: Node = null;
    @property(Node)
    parentc: Node = null;
    @property(Node)
    Viteitem: Node = null;

    @property(Node)
    MkNode: Node = null;

    @property(Button)
    bfreecpy: Button = null;
    @property(Button)
    bfreefce: Button = null;
    @property(Button)
    bfreewhats: Button = null;

    //
    private _data = null;

    // onLoad () {}

    start () {
        // 注册监听
        // this.addvt();
        // this.requestFreeCashInfo();
        // // 设置富文本信息
        // var v1 =  `<color=#F6FF00>${GlobalUserItem.getCurrentTagStr()}${200}</c>`;
        // var v2 =  `<color=#F6FF00>${GlobalUserItem.getCurrentTagStr()}${0.01}-${GlobalUserItem.getCurrentTagStr()}${20}</c>`;
        // var v3 =  `<color=#F6FF00>${GlobalUserItem.getCurrentTagStr()}${1}-${GlobalUserItem.getCurrentTagStr()}${20}</c>`;
        // var lab = `1.You can withdraw when your Actived cash reaches${v1}\n2.After your friends play game,you will randomly get ${v2}\n3.When your friends recharges,you will get${v3}(only once)\nNotice:Only inviting new device users is valid`;
        // this.lblgrule2.string = lab;
        // // 不显示界面
        // this.midcontent.active = false;
        // this.bgwith.interactable = false;
    }

    // 注册监听
    addvt(){
        this.bgclose.node.on(Node.EventType.TOUCH_END, this.onclose, this);
        this.bgwith.node.on(Node.EventType.TOUCH_END, this.onwithfor, this);
        this.bginvt.node.on(Node.EventType.TOUCH_END, this.oninvite, this);
        this.bcloseList.node.on(Node.EventType.TOUCH_END, this.oncloseInvt, this);

        this.bfreecpy.node.on(Node.EventType.TOUCH_END, this.onckcp, this);
        this.bfreefce.node.on(Node.EventType.TOUCH_END, this.onfbw, this);
        this.bfreewhats.node.on(Node.EventType.TOUCH_END, this.onwahts, this); 
    }

    protected onDisable(): void {
        // ExternalFun.getEventCenter().targetOff(this);
    }

    // 请求拼多多分享信息
    requestFreeCashInfo(){
        // http请求
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/duoduo/info";
        let params = "dynamicPassword=" + GlobalUserItem.szDynamicPass + "&userId=" + GlobalUserItem.dwUserID
		var self = this
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err){
                if (pInfo.data)
                {
                    // 获得了数据，初始化界面
                    self._data = pInfo.data;
                    if (self.initView)
                    {
                        self.initView(self._data);
                    }
                }
                
            }else
            {
                log("[sendV1] err", err)
            }
        })
    }

    // 初始化界面
    initView(data:any)
    {
        let actived_cash = data.grandTotal
        let bWithdraw = false
        if (actived_cash > 200)
        {
            actived_cash = 200
            bWithdraw = true
        }
        this.midcontent.active = true;
        this.bgwith.interactable = bWithdraw;
        
        // 设置显示文字
        let cash = 200 - data.grandTotal
        if (cash <= 0) cash = 0;
        this.lblgNum.string = GlobalUserItem.getCurrentTagStr() + data.grandTotal;
        var sub = GlobalUserItem.getCurrentTagStr() + cash.toFixed(2);
        this.lblgrule1.string = GlobalLanText.getStr("freeShare_string1")+` ${sub} `+GlobalLanText.getStr("freeShare_string2");
        //  设置进度条
        var rate = (data.grandTotal)/200;
        var wid = this.MkNode.children[0].getComponent(UITransform).width;
        this.MkNode.getComponent(UITransform).width = wid*rate;

        // to do 需要完善
        // 设置邀请码
        // if (data.parentCode != "" ){
            // self.tf_code:setString(data.parentCode.."")
            // self.tf_code:setEnabled(false)
            // self.btn_bindingcode:setEnabled(false)
        // }
    }

    // 设置邀请列表信息
    initInviteListView(data:any)
    {
        let list = data.pddList
        this.parentc.removeAllChildren();
        for(let i=0;i<list.length;i++){
            var pre = instantiate(this.Viteitem);
            pre.active = true;
            this.parentc.addChild(pre);
            var sp = pre.getComponent(FreeShareItem);
            sp.initData(list[i]);
        }
    }

    // 关闭按钮
    onclose(){
        this.node.removeFromParent();
    }

    // 关闭邀请列表界面 按钮
    oncloseInvt(){
        this.ninvtNode.active = false;
    }

    // 提现按钮实现
    onwithfor()
    {
        if (this._data.grandTotal < 200){
            return;
        }    

        // 请求提现
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/duoduo/transfer"
        let pddparams = "userId=" + GlobalUserItem.dwUserID + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&machineId=" + MultiPlatform.getInstance().getAndroidID();
        SceneManager.getInstance().showWaitLayer(10);
        let parentNode = this.node.parent;
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, pddparams, (err, pInfo)=>{
            SceneManager.getInstance().hideWaitLayer();
            if (!err)
            {
                if (pInfo.code == 200)
                {
                    // 能提现
                    let pData = pInfo.data;
                    // 显示提现界面
                    if (parentNode)
                    {
                        let parentScript = parentNode.getComponent(PlazaLayer);
                        if (parentScript && parentScript.addWithoutLayer)
                        {
                            parentScript.addWithoutLayer();
                        }
                    }   
                    
                    // 关闭当前界面
                    this.onclose();
                }else
                {
                    // 不能提现
                    if (typeof pInfo.msg === "string")
                    {
                        ExternalFun.getToastLayer().showToast(1.5, pInfo.msg);
                    }
                }
            }
        })
    }

    // 邀请列表按钮的实现
    oninvite(){
        this.ninvtNode.active = true;
        this.initInviteListView(this._data);
    }

    // facebook 分享
    onfbw(){
        var content = `Join me in ${GlobalUserItem.gameName} and play to win more`;
        var url = this.createurl();
        MultiPlatform.getInstance().FaceBookShareURL(url,content);
    }
    // whatsapp 分享
    onwahts(){
        var content = `Join me in ${GlobalUserItem.gameName} and play to win more`;
        var url = this.createurl();
        MultiPlatform.getInstance().WhatsAppShareURL(url,content);
        MultiPlatform.getInstance().setAFEvent("pdd_whats");
    }
    // 复制
    onckcp(){
        var url = this.createurl();
        MultiPlatform.getInstance().copyToClipboard(url);
        ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("freeShare_str1"));
        MultiPlatform.getInstance().setAFEvent("pdd_copy");
    }

    // 创建分享的链接
    createurl():string
    {
        let channelid = MultiPlatform.getInstance().getChannelId();
        channelid = (channelid.split("_"))[1];
        channelid = this._data.userCode + "_" + channelid + "_PDD";
        let url = "http://www.xxx.com";
        let adEventToken = GlobalUserItem.hallMainInfo.adEventToken;
        if (adEventToken)
        {
            if (adEventToken.share && adEventToken.share!="0")
            {
                url = "https://"+ adEventToken.enterGame + ".onelink.me/" + adEventToken.share + "?pid=" + channelid;
            }

            //af 的onelink地址
            if (adEventToken.fidId2 != "" ){
                url = adEventToken.fidId2+ "?code=" + this._data.userCode + "&pid=" + channelid;
            }
        }
       
        return url
    }

    // update (dt) {}
}

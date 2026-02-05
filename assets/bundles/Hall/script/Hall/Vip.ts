import { _decorator, Component, Button, sys, log, Label, Sprite } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { LABEL } from '../../../../../extensions/plugin-import-2x/creator/components/Label';
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';
// // vip充值界面（vip.prefab）

@ccclass('Vip')
export default class Vip extends Component {
    @property(Button)
    closeBtn: Button | null = null;
    @property(Button)
    sureBtn: Button | null = null;
    @property(Label)
    minGold: Label | null = null;
    // @property(Node)
    // minGold: Node = null;
    onLoad(){
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage()
    }
    start () {
        this.closeBtn.node.on("click", this.closeFunc, this);
        this.sureBtn.node.on("click", this.sureFunc, this)
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage(){
        this.minGold.string = ""+GlobalLanText.getStr("public_coin_str")+GlobalUserItem.minaddcashward
    }
    initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"Vip")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_joinviptip = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/joinviptip/"
        //背景
        let url_0 = url_commonnew + "common_bg_2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,this.node.getChildByName("bg").getComponent(Sprite))
        //
        let url_1 = url_joinviptip + "premium_title.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.node.getChildByName("bg").getChildByName("premium_title").getComponent(Sprite))
        //
        let url_2 = url_joinviptip + "premium_bg.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.node.getChildByName("bg").getChildByName("premium_bg").getComponent(Sprite))
    }
   // 关闭按钮
    closeFunc()
    {
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
    }
   // 确定按钮
    sureFunc()
    {
        AudioPlay.getInstance().playWindowSound(2);
       // 直接打开下单地址及跳转支付请求的url
        let devicedid = MultiPlatform.getInstance().getAndroidID();
        let AppKey = MultiPlatform.getInstance().getAppKey_gust();
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("goodsId=3")
        params.push("key=" + GlobalUserItem.szDynamicPass)
        params.push("price="+GlobalUserItem.minaddcashward)
        params.push("appKey=" + AppKey)
        params.push("deviceId=" + devicedid)
        // let params = "userId=" + GlobalUserItem.dwUserID + "&goodsId=3&key=" + GlobalUserItem.szDynamicPass + "&price=100" + "&appKey=" + AppKey + "&deviceId="+devicedid
        let payuurl = GlobalUserItem.sPayDomain + "/rout/payuPayment"
        if (PublicDefine.paysimulation)
        {
            payuurl = GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction
        }
        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(payuurl, params.join("&"), (err, info)=>{ 
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
            if(info.msg == "SUCCESS"){
                this.node.removeFromParent() 
                // sys.openURL(info.data.succeedUrl)
                MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl)
            }else{
                ExternalFun.getToastLayer().showToast(1.5,info.msg)
            }
            }else{
                log(" vip [req error]")
            }
        })

       // 打开url
       // cc.sys.openURL(payuurl + params.join("&"));

       // 关闭界面
       // this.node.removeFromParent();
    }
}

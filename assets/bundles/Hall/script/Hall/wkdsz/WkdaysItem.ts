import { _decorator, Component, Label, log, Node, Sprite, sys, tween, UITransform } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import SceneManager from "../../../../../Script/Model/SceneManager";
import { HUITYPE, PersistRootMgr } from "../../public/PersistRootMgr";
import { HttpMgr } from "../../../../../Script/Net/HttpMgr";
import { AudioPlay } from "../../../../../Script/External/AudioPlay";
import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
import GameTool from "../../../../../Script/Game/GameTool";
import HallGetCash from "../HallGetCash";
import { GlobalLanText } from '../../../../../Script/Lan/GlobalLanText';

@ccclass('WkdaysItem')

export class WkdaysItem extends Component {


    @property(Node)
    week_bg: Node = null;
    @property(Node)
    imgBaifenbi: Node = null;

    @property(Label)
    lblorice: Label = null;

    // buy
    @property(Node)
    bgevet: Node = null;

    // receive
    @property(Node)
    bcllect: Node = null;

    // left time
    @property(Node)
    leftTimeLb:Node = null;


    @property(Label)
    lpercent: Label = null;

    @property(Label)
    lpercent1: Label = null;

    @property(Label)
    lpernum: Label = null;

    @property(Label)
    wklb1: Label = null;

    @property(Label)
    wklb2: Label = null;

    @property(Node)
    imgIcon1: Node = null;
    @property(Node)
    imgIcon2: Node = null;

    @property(Node)
    finishPic1:Node = null;

    @property(Node)
    finishPic2:Node = null;

    onLoad(){
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }

    start () {
        // 按钮监听
        this.bgevet.on(Node.EventType.TOUCH_END, this.clidkgain_start, this);
        this.bcllect.on(Node.EventType.TOUCH_END, this.ckcollct, this);
    }
    initRemote(){
        let url_texture = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/weekcard/"
        let url_2 =  url_texture+"baifenbi.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.imgBaifenbi.getComponent(Sprite)) 

        let url_3 =  url_texture+"btn_receive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.bcllect.getComponent(Sprite)) 

        let url_4 = url_texture+"time_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.leftTimeLb.getComponent(Sprite)) 

        let url_5 = url_texture+"imgReceive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.finishPic1.getComponent(Sprite)) 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.finishPic2.getComponent(Sprite)) 
        
        // let url_images = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/daygoldicon/"
        // let url_6 = url_images+"icon_02.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.imgIcon1.getComponent(Sprite)) 
        // let url_7 = url_images+"icon_06.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7,this.imgIcon2.getComponent(Sprite)) 
    }
    private _funbk:Function = null;
    setFun(fun:Function){
        this._funbk = fun;
    }

    private curItemInfo:any = null;

    initRemoteBg(){  
        ExternalFun.delayDisplayWindow(this.node,"WkdaysIten")
        let url_texture = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/weekcard/"
        let url_1 = url_texture+"week_bg.png" 
        if(this.curItemInfo.activeId == 902){
            url_1 = url_texture+"month_bg.png" 
        }
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.week_bg.getComponent(Sprite))
    }   
    initData(data:any){
        this.curItemInfo = data;
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemoteBg()
        }
        this.lblorice.string =GlobalLanText.getStr("public_coin_str") + ExternalFun.formatNumber(Number(data.price)) 
        this.lpercent.string = data.discount + "/"
        this.lpercent1.string = data.discount + ""

        this.wklb1.string = "" + ExternalFun.formatNumber(Number(data.totalGiftGold))  
        this.wklb2.string = "" +ExternalFun.formatNumber(Number(data.everyGold)) 
        // 
        // 周卡
        // if(data.activeId == 901){
            // 未购买
            if(data.status == 1){
                this.lpernum.string = "" + data.totalDay;

            }else if(data.status == 2){
                this.lpernum.string = "" + data.remaining;


            }else if(data.status ==3 ){
                this.lpernum.string = "" + data.remaining;
            }

            // buy btn
            this.bgevet.active = data.status == 1;
            this.bcllect.active = data.status == 3;
            this.finishPic1.active = data.status != 1;
            this.finishPic2.active = data.status == 2;
            this.leftTimeLb.active = data.status == 2;
            this.bcllect.active = data.status == 3;
            if(data.status == 2){
                // show week time
                this.showWeekLeftTime(data.countdown)
            }
        // }else{
        //     // 月卡
        // }
    }

    showWeekLeftTime(countTime = 0){
        var strNode = this.leftTimeLb.getChildByName("timestr")
        tween(strNode).stop()

        if(countTime <= 0){
            this.leftTimeLb.active = false;
            return
        }
        
        let downTimeAni = tween()
        .call(()=>{
            if(this && this.node){
                if(countTime > 0 && strNode){
                    strNode.getComponent(Label).string = GameTool.timeStampToClock(countTime);
                    countTime -- ;
                }else{
                    this.leftTimeLb.active = false;
                    tween(strNode).stop();
                    this.reqWeekCardInfo();
                    return;
                }
            }
            
        })
        .delay(1)

        tween(strNode).repeatForever(downTimeAni).start()

    }

    reqWeekCardInfo(){
        ExternalFun.getEventCenter().emit("WeekVipReqWeekData")
    }

    checkShopModifyInfo(){
        let self = this;
		let callBack = function (err, pInfo) {
			log("[addAddCashLayer]", pInfo)
			if (pInfo && pInfo.code == 200) {
				// 显示填写CPF
                if(pInfo.data.type == "false"){
                    ExternalFun.getEventCenter().emit("addShopModify");
                }else{
                    self.clidkgain()
                }
			} else {// 提示错误信息
				ExternalFun.getToastLayer().showToast(2, pInfo.msg);
			}
		}
		// 请求商城信息
		HttpMgr.getInstance().checkShopModifyInfo(callBack);
    }

    clidkgain_start(){
        if(GlobalLanText.getLanguage() == "Brazil"){
            this.checkShopModifyInfo()
        }else{
            this.clidkgain()
        }
    }
    // 购买按钮实现
    clidkgain(){
        log("clidkgain");
        AudioPlay.getInstance().playWindowSound(1);

        // let wdPos = this.bgevet.parent.getComponent(UITransform).convertToWorldSpaceAR(this.bgevet.position)
        // ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", { cash: 0, wordPos: wdPos })
        // ExternalFun.getEventCenter().emit("CLOSE_WEEK_VIP_LAYER");
        // return

        let price = this.curItemInfo.price;
        let activeId = this.curItemInfo.activeId;
        SceneManager.getInstance().showWaitLayer(10);
        
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("goodsId=" + activeId)
        params.push("key=" + GlobalUserItem.szDynamicPass)
        params.push("price=" + price)
        params.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
        params.push("deviceId="+MultiPlatform.getInstance().getAndroidID())

        let reqUrl = GlobalUserItem.sPayDomain + "rout/payuPayment"
        // 模拟支付？？
        if(PublicDefine.paysimulation){
            reqUrl = GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction;
        }

        HttpMgr.getInstance().sendRequest_fastGet(reqUrl, params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            try {
                if(!err && info){
                    if(info.msg == "SUCCESS"){
                        // succeedUrl
                        log("[pollingPay]succeedUrl", info)
                        GlobalUserItem.isFromShopRecharge = true
                        // sys.openURL(info.data.succeedUrl);
                        let wdPos = this.bgevet.parent.getComponent(UITransform).convertToWorldSpaceAR(this.bgevet.position)
                        GlobalUserItem.posArr.push(wdPos)
                        ExternalFun.getEventCenter().emit("CLOSE_WEEK_VIP_LAYER");
                        MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl)
                        return;
                    }else{
                        ExternalFun.getToastLayer().showToast(1.5, info.msg);
                    }
                }
            } catch (error) {
                log("[pollingPay] req error")
            }
        })
    }

    // 收集按钮实现
    ckcollct(){
        // http请求
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/active/weekCard/get";
        let params = "userId=" + GlobalUserItem.dwUserID + "&types=" + this.curItemInfo.activeId
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && pInfo){
                if (pInfo.code == 200)
                {
                    let pData = pInfo.data;
                    let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                    lp.getComponent(HallGetCash).set_getAwardNum(pData.gold)
                    lp.getComponent(HallGetCash).showLayerType(1)
                    this.reqWeekCardInfo();
                    // if (pData.giftType != this.curItemInfo.type)
                    // {
                    //     return;
                    // }
                    // // 存储信息
                    // HallHttpDataMgr.getInstance().weekDayCollectInfo = pData
                }else{
                    log("[week award receive] error pInfo", pInfo)
                }
            }
        })
    }

    

    // update (dt) {}
}

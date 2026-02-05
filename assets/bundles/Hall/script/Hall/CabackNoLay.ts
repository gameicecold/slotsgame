import { _decorator, Component, Label, Button ,Node, v3, log, UITransform, Sprite } from 'cc';
const { ccclass, property } = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';
// // 储蓄罐界面

@ccclass('CabackNoLay')
export class CabackNoLay extends Component {


    @property(Node)
    nodeBocent: Node = null;
    @property(Label)
    lblalb: Label = null;
    @property(Label)
    lacanb: Label = null;
    @property(Button)
    brecive: Button = null;
    @property(Button)
    bcdclose: Button = null;
    @property(Node)
    imgCash: Node = null;
    // @property(Label)
    // lgdBorule: Label = null;
    // @property(Button)
    // bgdopRule: Button = null;
    // @property(Button)
    // bgdcloseRule: Button = null;

    private bonusData:any = null;

    // protected onDisable(): void {
    //     ExternalFun.getEventCenter().targetOff(this);
    // }
    onLoad(){
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start() {
        this.bonusData = HallHttpDataMgr.getInstance().bonusDataInfo;

        this.initEvent();

        let bonus = 0;  // 储蓄罐里的值
        let cash = 0;   // 可提取的值
        if (this.bonusData)
        {
            bonus = this.bonusData.bonus || 0;
            cash = this.bonusData.cash || 0;
        }
        // 显示数值
        this.lblalb.string = bonus.toFixed(2);
        this.lacanb.string = cash.toFixed(2);

        // 设置规则界面
        // var lab = `All the bonuses you get will be placed here.Whenever\nyou lose money in the game,the bonus will be converted\n
        // into cash at 5% of the money you lose.At this time,you\ncan collect cash.`;
        // this.lgdBorule.string = lab;
    }

    initEvent() {
        this.brecive.node.on(Node.EventType.TOUCH_END, this.onClickReceive, this);
        this.bcdclose.node.on(Node.EventType.TOUCH_END, this.onClickClose, this);
    }

    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }

    initRemote(){
        return 
        ExternalFun.delayDisplayWindow(this.node,"CabackNoLay")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_allbonus = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/Allbonus/"
        //背景
        let url_0 = url_allbonus + "bonus_title.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,this.nodeBocent.getChildByName("bonus_title").getComponent(Sprite))
        //
        let url_1 = url_allbonus + "bonus_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.nodeBocent.getChildByName("bonus_bg").getComponent(Sprite))
        //
        let url_2 = url_allbonus + "bonus_money.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.nodeBocent.getChildByName("lcjahount_bg").getComponent(Sprite))
        //
        let url_3 = url_allbonus + "bouns_info.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.nodeBocent.getChildByName("bouns_info").getComponent(Sprite))
            
        let url_4 = url_allbonus + "CASH.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.imgCash.getComponent(Sprite))

        let url_5 = url_commonnew + "common_btn_collect.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.brecive.getComponent(Sprite))
        
    }
    onClickClose() {
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
    }

    onClickReceive() {
        
        // let wdPos = this.brecive.node.worldPosition
        // ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", {cash:444,wordPos:wdPos})
        // return
        // if (!this.brecive.interactable) {
        //     return;
        // }
        // log("储蓄罐-领取奖励");
        
        SceneManager.getInstance().showWaitLayer(10)
        AudioPlay.getInstance().playWindowSound(1);

        let param = "dynamicPassword=" + GlobalUserItem.szDynamicPass + "&userId=" + GlobalUserItem.dwUserID;
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "bonus/get";
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            log("储蓄罐-领取奖励", pInfo)
            if (pInfo.code == 200) {
                let pData = pInfo.data;
                // 可提现清零
                this.lacanb.string = "0.00"
                // 更新身上金币
                let nAddNum = pData.cash;
                //通知更新金币
                ExternalFun.getEventCenter().emit("RELOAD_GOLD")

                // 如果大厅储蓄罐按钮上有红点，需要清除红点
                ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", {cash:nAddNum,wordPos:this.brecive.node.worldPosition})

            } else {
                // 提示错误信息
                ExternalFun.getToastLayer().showToast(2, pInfo.msg);
            }
        })
    }

    

    // update (dt) {}
}

// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, log, Node, sp, Tween, tween, v3 } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import HallLeftActivity from "./HallLeftActivity";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';
import GameTool from '../../../../Script/Game/GameTool';
import { GlobalUserItem } from '../../../../Script/Model/GlobalUserItem';

@ccclass('HallLeftActivityItem')
export default class HallLeftActivityItem extends Component {

    @property(Node)
    nodesk: Node = null;
    @property(Label)
    numText: Label = null;

    @property(Node)
    redPoint: Node = null;

    @property(Node)
    timeStr: Node = null;

    // LIFE-CYCLE CALLBACKS:
    public m_strTimePos = v3(0,0,0)
    onLoad () {
     
    }

    start () {
        // this.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);
      //  this.m_strTimePos = this.timeStr.getPosition()
            //
       
    }
   
    setSpSk(skName:string){
        if(skName == "LuckTurn"){
            //轮盘
            let url_LuckTurn = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/LuckTurn"
            let Spk_1 = this.nodesk.getComponent(sp.Skeleton)
            ExternalFun.getInstance().loadRemoteSkeleton(url_LuckTurn,"spin_icon", Spk_1,"newanimation") 
        }else if(skName == "Bindphone"){
            //绑定手机
            let url_binging = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/binging"
            let Spk_2 = this.nodesk.getComponent(sp.Skeleton)
            ExternalFun.getInstance().loadRemoteSkeleton(url_binging,"yonghuxinxi-icon", Spk_2,"newAnimation")
        }else if(skName == "BankruptcyActivity"){
             //破产活动
             let url_bankruptcyActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/bankruptcyActivity"
             let Spk_3 = this.nodesk.getComponent(sp.Skeleton)
             ExternalFun.getInstance().loadRemoteSkeleton(url_bankruptcyActivity,"great_deals", Spk_3,"animation") 
        }else if(skName == "LimitedTimeGiftActivity"){
            //破产活动
            let url_limitedTimeGiftActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/LimitedTimeGiftActivity"
            let Spk_4 = this.nodesk.getComponent(sp.Skeleton)
            ExternalFun.getInstance().loadRemoteSkeleton(url_limitedTimeGiftActivity,"Crzay_sale", Spk_4,"animation") 
            this.m_strTimePos = this.timeStr.getPosition()
            this.timeStr.setPosition(v3(this.m_strTimePos.x-18 ,this.m_strTimePos.y,this.m_strTimePos.z))
       }
    }
    showRedPoint(){
        this.redPoint.active = true;
    }
    hideRedPoint(){
        this.redPoint.active = false;
    }

    setNumText(num){
        this.numText.string = ExternalFun.formatNumber(Number(num)) + "";
    }
    showBankruptLeftTime(countTime = 0){
        Tween.stopAllByTarget(this.timeStr)
        if(countTime <= 0){
            this.timeStr.active = false
            return
        }else{
            this.timeStr.active = true
        }
        
        let downTimeAni = tween()
        .call(()=>{
            if(this && this.node){
                if(countTime > 0 && this.timeStr){
                    this.timeStr.getComponent(Label).string = GameTool.timeStampToClock(countTime);
                    countTime -- ;
                    GlobalUserItem.m_BankruptcyActData.lessTime--
                }else{
                    log("礼包时间到 停止动画 隐藏入口")
                    GlobalUserItem.m_BankruptcyActData.Switch = false
                    GlobalUserItem.m_BankruptcyActData.lessTime = 0
                    GlobalUserItem.isBankruptcy = false
                    GlobalUserItem.isBankruptcyPop = false
                    Tween.stopAllByTarget(this.timeStr)
                    this.node.active = false
                    ExternalFun.getEventCenter().emit("MSG_GET_ACTVITY_CONFIG_UPDATE")
                   // this.node.removeFromParent()
                    return;
                }
            }
        })
        .delay(1)
        tween(this.timeStr).repeatForever(downTimeAni).start()
    }
    showLimitedGaifLeftTime(countTime = 0){
        Tween.stopAllByTarget(this.timeStr)
        if(countTime <= 0){
            this.timeStr.active = false
            return
        }else{
            this.timeStr.active = true
        }
        
        let downTimeAni = tween()
        .call(()=>{
            if(this && this.node){
                countTime = GlobalUserItem.m_LimitedGifgActData.lessTime
                if(countTime > 0 && this.timeStr){
                    this.timeStr.getComponent(Label).string = GameTool.timeStampToClock(countTime);
                    countTime -- ;
                    GlobalUserItem.m_LimitedGifgActData.lessTime--
                }else{
                    log("礼包时间到 停止动画 隐藏入口")
                    GlobalUserItem.m_LimitedGifgActData.switch = false
                    GlobalUserItem.m_LimitedGifgActData.lessTime = 0
                    GlobalUserItem.isLimitedTimeGift = false
                    Tween.stopAllByTarget(this.timeStr)
                    ExternalFun.getEventCenter().emit("MSG_GET_ACTVITY_CONFIG_UPDATE")
                    this.node.removeFromParent()
                    return;
                }
            }
        })
        .delay(1)
        tween(this.timeStr).repeatForever(downTimeAni).start()
    }
    // update (dt) {}
}

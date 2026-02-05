import { _decorator, Component, Button, Label ,Node} from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HallDataMgr, HallHttpDataMgr } from "../External/HallDataMgr";
// import { CMD_LoadEveryDayLogonReword, SUB_GIVE_REVRYDAY_LOGONREWORD } from "../Head/CMD_HallFrame";
// import { HallFrame } from "../Model/HallFrame";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
// // 周卡的每日领取（RegainNode.prefab）

@ccclass('RegainLayer')
export class RegainLayer extends Component {
    @property(Button)
    bRgcose: Button | null = null;
    @property(Button)
    bRgok: Button | null = null;
    @property(Label)
    tcoTps: Label | null = null;
    @property(Label)
    lblRgcd: Label | null = null;
    @property(Label)
    lblgetNum: Label | null = null;

    @property(Label)
    lbTitle: Label | null = null;

    private _collectInfo:any = null;
    private _canCollect:boolean = false;
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    
    start () {
       // 按钮监听
        this.bRgcose.node.on(Node.EventType.TOUCH_END, this.onclose, this);
        this.bRgok.node.on(Node.EventType.TOUCH_END, this.onckok, this);

        //
        this.lbTitle.string = GlobalLanText.getStr("regainLayer_uiStr1")
       // 显示的文字
        this._collectInfo = HallHttpDataMgr.getInstance().weekDayCollectInfo;
        if(this._collectInfo || this._collectInfo.weekCardScore  != 0)  //this._collectInfo.shareScore 没有利用
        {
           // 可领取
           this._canCollect = true;
           this.tcoTps.string = GlobalLanText.getStr("regainLayer_string1");
           this.lblgetNum.string = String(this._collectInfo.weekCardScore);
           this.lblRgcd.string = "";
        }else
        {
           // 没有可领取的
           this._canCollect = false;
           this.tcoTps.string =  GlobalLanText.getStr("regainLayer_string2");
           this.lblgetNum.string = "";
           this.lblRgcd.string = "";

           // 倒计时
           let self = this;
           let getTimeCallBack = function(err, pInfo:any)
           {
              if (!err)
              {
                // 获取剩余时间
                self._sec = 0;
                let pData = pInfo.data;
                if (pData && pData.countDown){
                   self._sec = pData.countDown
                }
                // 倒计时
                self.startTimer();
              }
           }
           // 请求剩余时间
           HttpMgr.getInstance().requestDayLeftTime(getTimeCallBack);
        }

    }
    protected onDisable(): void {
        HallHttpDataMgr.getInstance().weekDayCollectInfo = null;
       // ExternalFun.getEventCenter().targetOff(this);
    }
    private _timer = null;
    private _sec = 0;
    startTimer(){
        if(this._sec == 0){
             this.lblRgcd.string = "";
             return;
        }
        this.clearTime();
        this.lblRgcd.string = this.getMsec(this._sec);
        this._timer = setInterval(()=>{
              this.lblRgcd.string = this.getMsec(this._sec);
              this._sec--;
              if(this._sec<0){
                  ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("regainLayer_str1"));
                 this.clearTime();
                 this.lblRgcd.string = "";
              }
        },1000);
    }
    clearTime(){
        if(this._timer){
            clearInterval(this._timer);
            this._timer = null
        }
    }
   // 时间转换（秒 转为 时分秒）
    getMsec(cdsec){
        var hour = Math.floor(cdsec/3600);
        var subMsec = cdsec-hour*3600;
        var minute = Math.floor(subMsec/60);
        var sec = (subMsec-minute*60)%60;
        var hdec = hour<10?"0"+hour:hour;
        var mindec = minute<10?"0"+minute:minute;
        var secdec = sec<10?"0"+sec:sec;
        var last = hdec+":"+mindec+":"+secdec;
        return last;
    }
   // 关闭按钮实现
    onclose(){
        this.clearTime();
       // 通知更新财富
        ExternalFun.getEventCenter().emit("UPDATE_GOLD");
       // 刷新邮件
        ExternalFun.getEventCenter().emit("UPDATE_MAIL");
       // 关闭界面
        this.node.removeFromParent();
    }
   // ok按钮实现
    onckok(){
        if(this._canCollect){
           // 可领取
           let nType = this._collectInfo.giftType;
           let url = PublicDefine.MAIN_URL_HEAD + "/gift/pickUpAll";
           let params = "userId=" + GlobalUserItem.dwUserID + "&key=" + GlobalUserItem.szDynamicPass;
           if (nType)
           {
               params = params + "&giftType=" + nType
           }

           SceneManager.getInstance().showWaitLayer(10);
           HttpMgr.getInstance().sendRequest_fastGet(url, params, (err, pInfo)=>{
                SceneManager.getInstance().hideWaitLayer();
                if (!err){
                   // 禁用ok按钮
                   this.bRgok.interactable = false;
                   // 累加金币
                   let nCollectNum = Number(pInfo.data) || 0;
                    GlobalUserItem.lUserScore = GlobalUserItem.lUserScore + nCollectNum;

                   // 通知领取成功
                   var leb = GlobalLanText.getStr("regainLayer_str2")+`${GlobalUserItem.getCurrentTagStr()}${nCollectNum}`+GlobalLanText.getStr("regainLayer_str3");
                   ExternalFun.getToastLayer().showToast(1.5, leb);

                   // 关闭界面
                   this.onclose();
                }
            })
        }else{
             this.onclose();
        }
    }
   // update (dt) {}
}

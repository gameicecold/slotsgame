import { _decorator, Component, Node, Label, assetManager, Sprite, log, SpriteAtlas, SpriteFrame } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';

@ccclass('SignInOrdinaryItem')
export default class SignInOrdinaryItem extends Component {
    @property(Node)
    iconImg: Node | null = null;
    @property(Label)
    textGold: Label | null = null;
    
    @property(Label)
    aniLb: Label | null = null;
    @property(Node)
    handAniNode:Node | null = null
    @property(Node)
    selectPic:Node | null = null;
    @property(Node)
    resignNode:Node | null = null;
    @property(Node)
    tomorrowNode:Node | null = null;

    private _pData:any = null
    private _pDayIndex = -1;
    start () {
        
    }
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    protected onDisable(): void {
        if(this.m_timer){
            clearInterval(this.m_timer);
            this.m_timer = null;
        }
    }
    // protected onDestroy(): void {
    //     if(this.m_timer){
    //         clearInterval(this.m_timer);
    //         this.m_timer = null;
    //     }
    // }
    initRemote(){  
        ExternalFun.delayDisplayWindow(this.node,"SignInIten")
        let url_chcekin = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/checkin_pic/"
        //
        let url_2 =  url_chcekin+"img_select2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.selectPic.getComponent(Sprite)) 
        //
        let url_3 =  url_chcekin+"re_signing.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.resignNode.getComponent(Sprite)) 
        //
        let url_4 =  url_chcekin+"tomorrow.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.tomorrowNode.getComponent(Sprite)) 
     
    }   
    updateStatus(status){
        this._pData.status = status;
    }
   // 初始化
    public static nowDayReceiveFlag = false;
    initData(data:any, dayIndex ,bCurDayFlag:boolean)
    {
        this._pData = data;
        this._pDayIndex = dayIndex;
        this.textGold.string = GlobalUserItem.getCurrentTagStr() +ExternalFun.formatNumber(Number(data.gold)) 
        this.aniLb.node.active = false;
        this.handAniNode.active = false
        this.selectPic.active = false;
        this.resignNode.active = false;
        this.tomorrowNode.active = false;
        switch (data.status) {
            case 0:
                //can get double !!
                this.handAniNode.active = true;
                break;
            case 1:
                break
            case 2:
                this.selectPic.active = true;
                break
            case 3:
                this.aniLb.node.active = true;
                this.aniLb.string = "/" + data.nowMultiple
                this.handAniNode.active = true;
                break
            case 4:
                // next day recive
                //  if(SignInOrdinaryItem.nowDayReceiveFlag == true){
                // this.handAniNode.active = true;
                //  }
                if(!bCurDayFlag){
                    this.handAniNode.active = true;
                }
                break
            case 5:
                this.tomorrowNode.active = true;
                this.aniLb.node.active = true;
                this.aniLb.string = "/" + data.nowMultiple
                break
            default:
                break;
        }
    }
    public static nowDayReceiveFlag1 = false;
    
    private isClickWeek = false;
    private weekIsLock = false;
    initWeekData(data:any, dayIndex, isWeekCard = false,bCurDayWeekFlag:boolean){
        this._pData = data;
        this._pDayIndex = dayIndex;
        this.isClickWeek = true;
        // todo
        let huidiBg = this.node.getChildByName("huibg")
        huidiBg.active = !isWeekCard;
        this.weekIsLock = !isWeekCard;
        huidiBg.getChildByName("gold_text").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() +ExternalFun.formatNumber(Number(data.gold)) 

        this.textGold.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(data.gold)) 

        this.aniLb.node.active = false;
        this.handAniNode.active = false
        this.selectPic.active = false;
        this.resignNode.active = false;
        this.tomorrowNode.active = false;

        switch (data.status) {
            case 0:
                this.handAniNode.active = true;
                break;
            case 1:
                break;
            case 2:
                this.selectPic.active = true;
                break
            case 3:
                this.aniLb.node.active = true;
                this.aniLb.string = "/" + data.nowMultiple
                this.handAniNode.active = true;
                break
            case 4:
                // next day can get
                // if(SignInOrdinaryItem.nowDayReceiveFlag1 == true){
                // this.handAniNode.active = true;
                // }
                if(!bCurDayWeekFlag){
                    this.handAniNode.active = true;
                }
                break
            case 5:
                this.tomorrowNode.active = true;
                this.aniLb.node.active = true;
                this.aniLb.string = "/" + data.nowMultiple
                break
            default:
                break;
        }
    }
    gethandAniIsShow(){
        return this.handAniNode.active
    }
    getWeekIsLock(){
        return this.weekIsLock;
    }
    setIconPic(sp:SpriteFrame){
        // if(GlobalLanText.getLoadRemoteSwitch()){
        //     let url_daygoldicon = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/daygoldicon/"
        //     let url_1 = url_daygoldicon+"icon_0"+index+".png" 
        //     ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.iconImg.getComponent(Sprite))
        // }else{
            // let bd = assetManager.getBundle('Hall');
            // let iconPath = "images/gdHall/daygoldicon/godpic"
            // this.iconImg.getComponent(Sprite).spriteFrame = ExternalFun.getAtlasSpriteFrame(iconPath, `icon_0${index}`,bd);
       // }

       this.iconImg.getComponent(Sprite).spriteFrame = sp
    }
    updateMultiPle(mul){
        this._pData.nowMultiple = mul;
    }
    private m_timer = null;
    showDoubleAni(){
        log("[signInLayer] showDoubleAni", this._pData)
        this.handAniNode.active = false;

        this.aniLb.node.active = true;
        this.aniLb.string = "/1"
        if(this.m_timer){
            clearInterval(this.m_timer);
            this.m_timer = null;
        }

        var firstStart = 1;
        var secondStart = 1;
        var finishLb = this._pData.nowMultiple;
        this.m_timer = setInterval(()=>{
            if(firstStart < 9){
                firstStart ++;
                this.aniLb.string = "/" + firstStart
            }else{
                // clear it
                if(secondStart < finishLb){
                    this.aniLb.string = "/" + secondStart;
                    secondStart ++;
                }else{
                    // finish ani
                    this.aniLb.string = "/" + finishLb;
                    if(this.m_timer){
                        clearInterval(this.m_timer);
                        this.m_timer = null;
                    }
                    // tomorrow get
                    if(this._pData.status == 5){
                        // todo
                        this.tomorrowNode.active = true;

                        // show time req again
                        ExternalFun.getEventCenter().emit("SignLayer_update_init")
                    }else{
                        // req check in
                        // get award
                        // now get award
                        ExternalFun.getEventCenter().emit("SignLayer_requset_check_in",{dayIndex:this._pDayIndex, status:this._pData.status,clickWeek:this.isClickWeek})
                    }

                    // to do refresh check in point
                    ExternalFun.getEventCenter().emit("REFRESH_ACT_CONFIG")
                }

            }

        }, 0.08*1000)

    }
}

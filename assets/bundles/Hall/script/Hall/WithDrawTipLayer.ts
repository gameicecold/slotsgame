import { _decorator, Component, Label, log, Node, RichText, Sprite, SpriteFrame } from 'cc';
import { ExternalFun } from 'db://assets/Script/External/ExternalFun';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
const { ccclass, property } = _decorator;

@ccclass('WithDrawTipLayer')
export class WithDrawTipLayer extends Component {

    @property(Node)
    btn_ok:Node = null

    @property(Node)
    btn_ok1:Node = null

    @property(Label)
    Lb:Label = null;

    @property(Node)
    btn_close:Node = null
    
    @property(Node)
    btn_goShop:Node = null
    
    @property(Node)
    showLb:Node = null;

    // @property(SpriteFrame)
    // spInfo:Array<SpriteFrame> = [];
    @property(SpriteFrame)
    spArr:Array<SpriteFrame> = []

    @property(Sprite)
    m_spPic:Sprite = null;


    private m_func;
    start() {
        this.btn_ok.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        this.btn_ok1.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        this.btn_close.on(Node.EventType.TOUCH_END, this.onBtnCallBack1, this)
        this.btn_goShop.on(Node.EventType.TOUCH_END, this.onBtnCallBack1, this)
        let str1 = `<color=#b85404>قم بإيداع 100 جنيه مصري للترقية إلى vip1  ثم يمكنك سحب النقود.</color>`
        this.showLb.getComponent(RichText).string = str1;
    }

    onBtnCallBack(event){
        if(this.m_func){
            this.m_func()
        }
        ExternalFun.getEventCenter().emit("OPEN_VIP_CENTER_LAYER")
        
    }
    onBtnCallBack1(event){
        let tg = event.target
        if(this.btn_close == tg){
            this.node.active = false
        }else if(tg == this.btn_goShop){
            if(this.m_func){
                this.m_func()
            }
            ExternalFun.getEventCenter().emit("OPEN_FIRST_CHARGE", {show:true})
        }
        
    }

    setTexttip(tips){
        this.Lb.string = tips;
    }
    setMfun(mf){
        this.m_func = mf;
    }

    // show type
    setShowType(stype = 1, st = 1){

        // this.showLb.active = stype == 1
        this.btn_goShop.active = stype == 1

        // this.Lb.node.active = !(stype == 1)
        this.btn_ok.active = !(stype == 1)
        this.btn_ok1.active = !(stype == 1)

        log("[setShowType] st", st)
        this.m_spPic.spriteFrame = this.spArr[st] || this.spArr[0];
    }

    update(deltaTime: number) {
        
    }
}



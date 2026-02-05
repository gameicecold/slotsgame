import { _decorator, Component, Label, Event ,UIOpacity, tween, v3, Vec3} from 'cc';
const {ccclass, property} = _decorator;

import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";

@ccclass('ContDownN')

export class ContDownN extends Component {

    @property(Label)
    lblsanum: Label = null;


    // LIFE-CYCLE CALLBACKS:

    onLoad () {
        this.node.active = false;
        //this.node.zIndex=100;
        GameFrameEngine.getInstance().getEventCenter().on("START_TIMER", this.onStartTimer, this);
        GameFrameEngine.getInstance().getEventCenter().on("STOP_TIMER", this.onStopTimer, this);
    }

    start () {

    }
    private chairID: number;
    // private timeCount:number;
    // private timedt:number=0;
    private curTime: number = -1;
//  onStartTimer(e: Event.EventCustom){
    onStartTimer(e){
        this.curTime = Number(e[0]);
        this.chairID = Number(e[1]);
        this.startAction(this.curTime);
    }

    startAction(curTime): void {
        this.curTime = curTime;
        this.node.active = true;
        this.lblsanum.string = `${this.curTime}`;

        tween(this.node)
        .repeatForever( 
            tween()
            .delay(1)
            .call(()=>{
                this.curTime--;
                if(this.curTime>0){
                    this.lblsanum.string = `${this.curTime}`;
                    this.lblsanum.node.scale = v3(1.5,1.5,1.5);
                    tween(this.lblsanum.node)
                    .to(0.1,{scale:v3(1,1,1)})
                    .start()
                }
    
                if(this.curTime<=0){
                    tween(this.node.getComponent(UIOpacity))
                    .to(0.1 ,{opacity:0})
                    .call(()=>{
                        this.onStopTimer(null);
                    }).start()
                }
            })
        )
        // var seq = sequence(delayTime(1),callFunc(()=>{
        //     this.curTime--;
        //     if(this.curTime>0){
        //         this.lblsanum.string = `${this.curTime}`;
        //         this.lblsanum.node.scale = 1.5;
        //         var seq2 = scaleTo(0.1,1);
        //         this.lblsanum.node.runAction(seq2);
        //     }

        //     if(this.curTime<=0){
        //         var seq4 = sequence(fadeOut(0.1),callFunc(()=>{
        //             this.onStopTimer(null);
        //         },this,null));
        //         this.node.runAction(seq4);
        //     }
        // },this,null));
        // var forever = repeatForever(seq);
        // this.node.runAction(forever);

        // this.lblsanum.node.scale = 1.5;
        // var seq2 = scaleTo(0.1,1);
        // this.lblsanum.node.runAction(seq2);

        this.node.scale = v3(1.5,1.5,1.5);
    
        this.node.getComponent(UIOpacity).opacity = 50;
        tween(this.node)
        .to(0.1 ,{scale:v3(1,1,1)})
        .start()
        tween(this.node.getComponent(UIOpacity))
        .to(0.1 ,{opacity :255})
        .start()
        // var seq3 = spawn(scaleTo(0.1,1),fadeIn(0.1));
        // this.node.runAction(seq3);
    }

    onStopTimer(e): void {
        this.node.active = false;
        //this.node.stopAllActions();
        tween(this.node).stop()
        //this.lblsanum.node.stopAllActions();
        tween(this.lblsanum.node).stop()
        this.lblsanum.string;
        this.node.getComponent(UIOpacity).opacity = 255;
        // var lab_num = this.node.getChildByName("num").getComponent(Label);
        // this.lab_dec.node.getComponent(UIOpacity).opacity = 255;
        // this.lab_dec.node.stopAllActions();
    }



    // update (dt) {}
}

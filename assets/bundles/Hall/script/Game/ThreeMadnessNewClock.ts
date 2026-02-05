import { _decorator, Component, Label, Animation, log , v3,UIOpacity, UITransform, tween, NodeEventType} from 'cc';

const {ccclass, property} = _decorator;
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";

@ccclass('ThreeMadnessNewClock')

export class ThreeMadnessNewClock extends Component {

    @property(Label)
    lab_dec: Label = null;
    // @property(Node)
    // decNode: Node = null;
    
    @property(Animation)
    bgRotate: Animation = null;
    //clock_eff: Animation = null;
    // @property(Sprite)
    // sprNumber: Sprite = null;
    


    private chairID: number;
    private timeCount:number;
    private timedt:number=0;
    private curTime: number = -1;

    // LIFE-CYCLE CALLBACKS:

    onLoad () {
        this.node.active = false;
        //this.node.zIndex=100;
        GameFrameEngine.getInstance().getEventCenter().on("START_TIMER", this.onStartTimer, this);
        GameFrameEngine.getInstance().getEventCenter().on("STOP_TIMER", this.onStopTimer, this);
        //this.startAction(0,5);
    }

    setClockState(type){
        if(type == 0){
            // this.decNode.active = true;
            //this.clock_eff.node.active = false;
            //this.sprNumber.node.active = false;
        }else if(type == 1){
            // this.decNode.active = true;
            //this.clock_eff.node.active = true;
            //this.sprNumber.node.active = true;
        }
    }

    onStartTimer(e): void { 
        log("fsrt");
        this.onStopTimer();
        this.curTime = Number(e[0]);
        this.chairID = Number(e[1]);

        //各游戏额外处理，比如麻将中的东南西北指向
        //GameFrameEngine.getInstance().getEventCenter().emit("HANDLE_CLOCK", [this.chairID]);
        this.startAction(this.chairID,this.curTime);
    }

    startAction(chairID,curTime){
        // this.node.active = true;
        // this.curTime = curTime;
        // this.chairID = chairID;
        // var type = this.curTime>=3?0:1;
        // this.setClockState(type);
        // this.lab_dec.string = `${this.curTime}s`;
        // this.bgRotate.play();
        // var seq = sequence(delayTime(1),callFunc(function(){
        //     this.curTime--;
        //     var type = this.curTime>=3?0:1;
        //     this.setClockState(type);
        //     this.lab_dec.string = `${this.curTime}s`;
        //     if(this.curTime==3){
        //         AudioPlay.getInstance().playEffect(MusicConst.GAME_WARN);
        //         this.setClockState(1);
        //     }
        //     if(this.curTime<=0){
        //         this.onStopTimer();
        //     }
        // },this,null));
        // var forever = repeatForever(seq);
        // this.node.runAction(forever);
        this.startAcion2(curTime);
    }

    
    startAcion2(curTime){
        log("reats2");
        this.node.active = true;
        var lab_num = this.node.getChildByName("num").getComponent(Label);
        this.curTime = curTime;
        lab_num.string = `${this.curTime}`;
        this.lab_dec.string = `${this.curTime}`;
        
        this.lab_dec.node.getComponent(UIOpacity).opacity = 255;  
        this.lab_dec.node.scale = v3(1,1,0);
        lab_num.node.getComponent(UITransform).anchorX = 0.5; 
        this.lab_dec.node.getComponent(UITransform).anchorX = 0.5; 
        // var seqFade = sequence(fadeIn(0.2),delayTime(0.6),fadeOut(0.2));
        // var seqFade = spawn(scaleTo(0.5,5),fadeOut(0.5)); 
        // this.lab_dec.node.runAction(seqFade); 

        tween(this.lab_dec.node)
        .to(.5, {scale:v3(5,5,5)})
        .start()
        tween(this.lab_dec.node.getComponent(UIOpacity))
        .to(.5, {opacity:0})
        .start()
      
        
        tween(this.node).repeatForever(
            tween().delay(1).call(()=>{
                this.curTime--;
                this.lab_dec.string = `${this.curTime}`;
                lab_num.string = `${this.curTime}`;
                this.lab_dec.node.getComponent(UIOpacity).opacity = 255;
                this.lab_dec.node.scale = v3(1,1,1);
                if(this.curTime == 1){
                    lab_num.node.getComponent(UITransform).anchorX = 0.6;
                    this.lab_dec.node.getComponent(UITransform).anchorX = 0.6;
                }else{
                    lab_num.node.getComponent(UITransform).anchorX = 0.5;
                    this.lab_dec.node.getComponent(UITransform).anchorX = 0.5;
                }
                // var seqFade = spawn(scaleTo(0.5,5),fadeOut(0.5));
                // this.lab_dec.node.runAction(seqFade);
                tween(this.lab_dec.node)
                .to(0.5,{scale:v3(5,5,5)})
                .start()
                tween(this.lab_dec.node.getComponent(UIOpacity))
                .to(0.5,{opacity:0})
                .start()

                if(this.curTime<=0){
                    this.onStopTimer();
                }
            })
        ).start()
     

        // var seq = sequence(delayTime(1),callFunc(function(){ 
        //     this.curTime--;
        //     // if(this.curTime == 0){
        //     //     this.lab_dec.string = `GO`;
        //     // }else{
                
        //     // }
        //     this.lab_dec.string = `${this.curTime}`;
        //     lab_num.string = `${this.curTime}`;
        //     this.lab_dec.node.getComponent(UIOpacity).opacity = 255;
        //     this.lab_dec.node.scale = 1;
        //     if(this.curTime == 1){
        //         lab_num.node.getComponent(UITransform).anchorX = 0.6;
        //         this.lab_dec.node.getComponent(UITransform).anchorX = 0.6;
        //     }else{
        //         lab_num.node.getComponent(UITransform).anchorX = 0.5;
        //         this.lab_dec.node.anchorX = 0.5;
        //     }
        //     var seqFade = spawn(scaleTo(0.5,5),fadeOut(0.5));
        //     // let seqFade = sequence(fadeIn(0.2),delayTime(0.6),fadeOut(0.2));
        //     this.lab_dec.node.runAction(seqFade);
        //     // AudioPlay.getInstance().playEffect(MusicConst.GAME_WARN);
        //     if(this.curTime<=0){
        //         this.onStopTimer();
        //     }
        // },this,null));
        // var forever = repeatForever(seq);
        // this.node.runAction(forever);
    }

    palyClips(){
        //this.clock_eff.play("Clock_bao");
    }

    onStopTimer2(){
        this.node.active = false;
        tween(this.node).stop()//this.node.stopAllActions();
        var lab_num = this.node.getChildByName("num").getComponent(Label);
        this.lab_dec.node.getComponent(UIOpacity).opacity = 255;
        tween(this.lab_dec.node).stop()//  this.lab_dec.node.stopAllActions();
    }

    //onStopTimer(e: Event.EventCustom): void {
    onStopTimer(): void {
        // this.node.stopAllActions();
        // this.bgRotate.stop();
        // this.node.active = false;
        this.onStopTimer2();
    }

    start () {

    }

    // update (dt) {}
}

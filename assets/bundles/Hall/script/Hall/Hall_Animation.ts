/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { _decorator, instantiate, log,Node, v3, Vec2, Vec3 ,tween,UITransform } from "cc";
import { PlazaLayer } from "../Client/PlazaLayer";
const {ccclass, property} = _decorator;

@ccclass
export class Hall_Animation{

    // @property(Node)
    // goldParent: Node = null;

    private static instance:Hall_Animation = null;
    private hallsp: PlazaLayer;
    public static getInstance(): Hall_Animation {
        if (!this.instance) {
            this.instance = new Hall_Animation();
        }
        
        return this.instance;
    }

    setHallSp(gs:PlazaLayer){
        this.hallsp = gs;
    }


    flyAni(){
        // log("flyAni");
        // var startNode = this.hallsp.aniNode.getChildByName("goldParent");
        // var labNode = this.hallsp.RoomTopSp.lab_goldNum.node;
        // this.chipToCenter(8,startNode,labNode);
    }
    private flyTime = 0.5;
    chipToCenter(mi:number,startNode:Node,endNode:Node,callBack = null): void{
        // let wPos = endNode.convertToWorldSpaceAR ( v2 ( 0, 0 ) );
        let wPos = endNode.parent.getComponent(UITransform).convertToWorldSpaceAR ( endNode.getPosition() );
        var nodePos:Vec3 = startNode.getComponent(UITransform).convertToNodeSpaceAR(wPos);
        // var endNode = this.content.node.getChildByName("endNode");
        var chipTmp = startNode;
        var num = mi;
        var averageTime = 1/num>0.1?0.08:1/num;
        for(var i=0;i<num;i++){
            (function(i){
                var delyTime = i*averageTime;
                var prefab = instantiate(this.hallsp.flyChipPrefab);
                chipTmp.addChild(prefab);
                prefab.scale = 0.6;
                var seq = sequence(delayTime(delyTime),moveTo(this.flyTime,nodePos.x,nodePos.y),callFunc(function(){
                    // if(i == num-1){
                    //     if(callBack)
                    //     callBack();
                    // }
                    prefab.removeFromParent();
                }.bind(this),this,null));
                prefab.runAction(seq);
                prefab.runAction(scaleTo(this.flyTime,v3(1,1,0)));
            }.bind(this))(i);
        }
    }

    playAllAni(){
        var circleTimes = 1;
        var moveTimes = 1;
        var but_doubleAdd = this.hallsp.RoomTopSp.but_doubleAdd.node;
        but_doubleAdd.stopAllActions();
        var doublecircle_ani = but_doubleAdd.getChildByName("double_circle").getComponent(Animation);
        var doubleMove_ani = but_doubleAdd.getChildByName("maskMove").getChildByName("rect_move").getComponent(Animation);
        var cclip:AnimationClip = doublecircle_ani.defaultClip;
        var mclip:AnimationClip = doubleMove_ani.defaultClip;
        var circleTime = cclip.duration*circleTimes/cclip.speed;
        var moveTime = mclip.duration*moveTimes/mclip.speed;
        var seq1 = sequence(callFunc(function(){
            doubleMove_ani.node.active = false;
            doublecircle_ani.node.active = true;
            var playState = doublecircle_ani.play();
            playState.repeatCount = circleTimes;
        },this,null),delayTime(circleTime),callFunc(function(){
            doubleMove_ani.node.active = true;
            doublecircle_ani.node.active = false;
            doubleMove_ani.play();
        },this,null),delayTime(moveTime),callFunc(function(){
            doubleMove_ani.node.active = false;
            doublecircle_ani.node.active = false;
        },this,null),delayTime(0.5));
        var repeatF = repeatForever(seq1);
        but_doubleAdd.runAction(repeatF);
    }
    // update (dt) {}
}

/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { MyByteArray } from "../MyByteArray";
import { ToastLayer } from "../Client/ToastLayer";
import { AudioPlay } from "./AudioPlay";
import { md5 } from "../External/md5";
import {EventTargetManager} from "../Model/EventTargetManager";
import GameTool from "../Game/GameTool";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { log,Node, tween, UIOpacity, UITransform, v3 } from "cc";

export enum TYPE_WINDOW_ACTION{
    WINACTION_DEFAULT = 0,
    WINACTION_LEFT = 1,
    WINACTION_DOWN = 2,
    WINACTION_RIGHT = 3,
    WINACTION_UP = 4,
    WINACTION_SCALE = 5,
    WINACTION_FADEIN = 6,
    WINACTION_FADEOUT = 7,
}

export class WindowAction {

    private static instance: WindowAction;
    //作为全局 安卓调用
    public static getInstance(): WindowAction {
        if (!this.instance) {
            this.instance = new WindowAction();
        }
        
        return this.instance;
    }

    public playAction(node:Node,type:TYPE_WINDOW_ACTION = TYPE_WINDOW_ACTION.WINACTION_DEFAULT,fun:Function = null){
        if(type == TYPE_WINDOW_ACTION.WINACTION_DEFAULT){
            this.playDefault(node);
        }else if(type == TYPE_WINDOW_ACTION.WINACTION_LEFT){
            this.playMoveLeft(node)
        }else if(type == TYPE_WINDOW_ACTION.WINACTION_DOWN){

        }else if(type == TYPE_WINDOW_ACTION.WINACTION_RIGHT){
            this.playMoveRight(node);
        }else if(type == TYPE_WINDOW_ACTION.WINACTION_UP){

        }else if(type == TYPE_WINDOW_ACTION.WINACTION_SCALE){
            this.openLayerAction2(node,fun);
        }else if(type == TYPE_WINDOW_ACTION.WINACTION_FADEIN){
            this.playFadeInAction(node);
        }else if(type == TYPE_WINDOW_ACTION.WINACTION_FADEOUT){
            this.playFadeOutAction(node,fun);
        }
    }
    playDefault(node:Node){
        node.active = true;
    }

    //widget自动对齐要在下一帧才会生效，这里不能隐藏所以透明设置0
    //也可以重写widget使之在onLoad或者start对齐
    playMoveRight(node:Node,deltDistanceX=20,deltDistanceY=0){
        node.active = true;
        node.getComponent(UIOpacity).opacity = 0;

        setTimeout(function(){
            if(!node.isValid)return;
            node.getComponent(UIOpacity).opacity = 255;
            var endPos = node.getPosition();
            var width = node.getComponent(UITransform).width+1334/2;
            var startPos = v3(width,endPos.y);
            // var endPos = v2(0,0);
            var deltPos = v3(endPos.x-deltDistanceX,endPos.y-deltDistanceY);
            var time = 0.2;
            node.setPosition(startPos);
            log("playMoveRight start",node.getPosition(),deltPos,endPos);
            tween(node)
            .to(time, {position:deltPos})
            .to(.1, {position:endPos})
            .call(()=>{

            })
            .start()

            // var seq = sequence(moveTo(time,deltPos),moveTo(0.1,endPos),callFunc(function(){
           
            //     log("playMoveRight End",node.getPosition());
            //     // node.setPosition(0,0);
            // },this,null));
            // node.runAction(seq);
        }.bind(this),30);
    }
    playMoveLeft(node:Node,deltDistanceX=20,deltDistanceY=0){
        node.active = true;
        node.getComponent(UIOpacity).opacity = 0;
        setTimeout(function(){
            if(!node.isValid)return;
            node.getComponent(UIOpacity).opacity = 255;
            var endPos = node.getPosition();
            var width = -(node.getComponent(UITransform).width+667);
            var startPos = v3(width,endPos.y);
            // var endPos = v2(0,0);
            var deltPos = v3(endPos.x+deltDistanceX,endPos.y+deltDistanceY);
            var time = 0.2;
            node.setPosition(startPos);
            log("playMoveLeft start",node.getPosition(),deltPos,endPos);
            tween(node)
            .to(time, {position:deltPos})
            .to(.1, {position:endPos})
            .call(()=>{

            })
            .start()

            // var seq = sequence(moveTo(time,deltPos),moveTo(0.1,endPos),callFunc(function(){
            //     log("playMoveLeft End",node.getPosition());
            //     // node.setPosition(0,0);
            // },this,null));
            // node.runAction(seq);
        }.bind(this),30);
    }

    public playFadeInAction(node:Node){
        node.getComponent(UIOpacity).opacity = 0;
        tween(node.getComponent(UIOpacity))
        .to(.2, {opacity:255})
        .start()

        // var seq = sequence(fadeIn(0.2),callFunc(function(){

        // }));
        // // var seq = sequence(blink(0.2,2),callFunc(function(){

        // // }));
        // node.runAction(seq);
    }
    public playFadeOutAction(node:Node,fun:Function = null){
        tween(node.getComponent(UIOpacity))
        .to(.2, {opacity:0})
        .call(()=>{
            if(fun)fun();
        })
        .start()

        // var seq = sequence(fadeOut(0.2),callFunc(function(){
        //     if(fun)fun();
        // }));
        // node.runAction(seq);
    }

    public openLayerAction(node: Node, callBack: any = null, sc: number = 1) {
        node.scale = v3(0.2,0.2,0.2);
        // AudioPlay.getInstance().playWindowSound(2);
        tween(node)
        .to(.1, {scale:v3(sc,sc,sc)})
        .delay(.1)
        .call(()=>{
            if(callBack)
                callBack()
        })
        .start()
        // node.runAction(sequence(scaleTo(0.1, sc), delayTime(0.1), callFunc(callBack)));
    }
    public openLayerAction2(node: Node, callBack: any, sc: number = 1) {
        node.scale = v3(0.2,0.2,0.2);
        // var amongScale = 1.1;
        // AudioPlay.getInstance().playWindowSound(2);
        // node.runAction(sequence(scaleTo(0.2, amongScale),scaleTo(0.2, sc),delayTime(0.1), callFunc(callBack)));
        // node.runAction(sequence(scaleTo(0.2, sc),delayTime(0.1), callFunc(callBack)));

        tween(node)
        .to(.2, {scale:v3(sc,sc,sc)})
        .delay(.1)
        .call(()=>{
            if(callBack)
                callBack()
        })
        .start()
    }
}

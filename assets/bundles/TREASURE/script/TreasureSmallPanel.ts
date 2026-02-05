import { _decorator, Component, Node, Prefab, Label, sp, instantiate, v3, Tween, tween, log } from 'cc';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
import { TreasureGameProtocol ,TREASURE_BD_NAME } from './TreasureGameProtocol';
import { TreasureItem } from './TreasureItem';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { LBItem } from '../../Hall/script/Game/LB/LBItem';
const { ccclass, menu, property } = _decorator;

import { TreasureGameSence } from './TreasureGameSence';
import GameTool from '../../../Script/Game/GameTool';


// import ScenceManager from 'HNScenceManager'
@ccclass('TreasureSmallPanel')
@menu('Game/Treasure/SmallPanel')
export class TreasureSmallPanel extends Component {
    @property([Node])
    public rollBG :Array<Node>= [];
    @property(Prefab)
    public itemClone :Prefab = null;
    @property
    public sizec = 150;
    @property(Label)
    public tipsLabel:Label = null;
    @property(Label)
    public timeLabel:Label = null;
    @property(sp.SkeletonData)
    public normalSpine:sp.SkeletonData = null;

    public iconTimes = [1,2,3,5]; 
    public gameMainJS :TreasureGameSence = null
    public elementNode: Array<Array<Node>> = []
    public elementJS : Array<Array<TreasureItem>>= []; 
    public tempValue: Array<Array<number>> = []; 
    public elementNodeNumber = 5
    onLoad () {

        this.iconTimes = [1,2,3,5]; 
       // this.gameMainJS = ScenceManager.Instance().getGameComponent(); 
        this.gameMainJS = this.node.parent.getComponent(TreasureGameSence)
        this.elementNode = []; 
        this.elementJS = []; 
        this.tempValue = []; 
        for(let i = 0; i < 3; i++){ 
            this.elementNode[i] = []; 
            this.elementJS[i] = []; 
            this.tempValue[i] = []; 
            this.tempValue[i][0] = this.getRandomValue(); 
            this.tempValue[i][1] = this.getRandomValue(); 
            this.tempValue[i][2] = this.getRandomValue(); 
            this.tempValue[i][3] = this.getRandomValue(); 
            this.tempValue[i][4] = this.tempValue[i][0] 
            for(let j = 0; j < this.elementNodeNumber; ++j) { 
                let item = instantiate(this.itemClone); 
               // item.y = (j)*(this.sizec); 
                item.position = v3(item.position.x,(j)*(this.sizec))
                item.parent = this.rollBG[i]; 
                item.active = true; 
                this.elementNode[i][j] = item; 
                this.elementJS[i][j] = this.elementNode[i][j].getComponent(TreasureItem) //getComponent("LBItem"); 
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.gameMainJS.getItemSpineData(this.tempValue[i][j]), false); 
            } 
        } 
    }

    getRandomValue () {
        return Math.floor(Math.random()*100)%4+TreasureGameProtocol.NORMAL_ITEM_COUNT; 
    }

    public _rollResultData = null
    public _jackVal = null
    public inited = null
    public time = 0
    showPanel (oldArr: any, data: any, jack: any) {
        this.playEffect("feature_start") 
        this._rollResultData = data; 
        this._jackVal = jack; 
        this.node.active = true; 
        this.tipsLabel.node.active = false; 
        this.timeLabel.node.active = false; 
        this.inited = false; 
        let rule = this.node.getChildByName("rule"); 
        rule.active = false; 
        let aniNode = this.node.getChildByName("mask"); 
        let ani = aniNode.getComponent(sp.Skeleton); 
        ani.setAnimation(0, "a1", false); 
        ani.addAnimation(0, "a2", true); 
        for(let i = 0; i < 3; ++i) { 
            // this.rollBG[i].y = 0; 
            this.rollBG[i].position = v3(this.rollBG[i].position.x,0)
            // this.rollBG[i].scale = 0; 
            this.rollBG[i].scale = v3(0,0,0)
            for(let j = 0; j <  this.elementNodeNumber; ++j) { 
                if(j == 0){
                    this.elementNode[i][j].active = true
                }else{
                    this.elementNode[i][j].active = false
                }
            } 
        } 
        this.elementJS[0][0].setValue(-1, this.normalSpine, false); 
        this.elementJS[1][0].setValue(-1, this.normalSpine, false); 
        this.elementJS[2][0].setValue(-1, this.normalSpine, false); 
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        tween(this.node) 
            .delay(0.5) 
            .call(()=>{ 
                let rCnt = GameTool.getLocalStorageVaule("TREASURESRULECNT", 0); 
                if(rCnt < 10) { 
                    rule.active = true; 
                    GameTool.setLocalStorageVaule("TREASURESRULECNT", rCnt+1); 
                } 
                //this.rollBG[0].stopAllActions(); 
                Tween.stopAllByTarget(this.rollBG[0])
                tween(this.rollBG[0]) 
                    .to(0.2, {scale: v3(1.4,1.4,1.4)}) 
                    .to(0.1, {scale:v3(1.2,1.2,1.2) }) 
                    .start() 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                //this.rollBG[1].stopAllActions(); 
                Tween.stopAllByTarget(this.rollBG[1])
                tween(this.rollBG[1]) 
                    .to(0.2, {scale: v3(1.4,1.4,1.4)}) 
                    .to(0.1, {scale:v3(1.2,1.2,1.2) }) 
                    .start() 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                //this.rollBG[2].stopAllActions(); 
                Tween.stopAllByTarget(this.rollBG[2])
                tween(this.rollBG[2]) 
                    .to(0.2, {scale: v3(1.4,1.4,1.4)}) 
                    .to(0.1, {scale: v3(1.2,1.2,1.2)}) 
                    .call(()=>{ 
                        this.inited = true; 
                        this.timeLabel.node.active = true; 
                        this.time = 5; 
                        this.timeLabel.string = "continuar após "+this.time+" segundos"; 
                        this.schedule(this.startCountTime, 1); 
                    }) 
                    .start() 
            }) 
            .start() 
    }

    startCountTime () {
        this.time--; 
        this.timeLabel.string = "continuar após "+this.time+" segundos"; 
        if(this.time <= 0) { 
            this.timeLabel.node.active = false; 
            this.unschedule(this.startCountTime); 
            this.startRollActions(); 
        } 
    }

    resetRollingItemValue (idx: any) {
        for(let j = 1; j < 4; ++j) { 
            this.tempValue[idx][j] = this.getRandomValue(); 
            this.elementJS[idx][j].setValue(this.tempValue[idx][j], this.gameMainJS.getItemSpineData(this.tempValue[idx][j]), false); 
        } 
    }
    public totalTimes = 0
    startRollActions () {
        if(!this.inited) {return;} 
        this.timeLabel.node.active = false; 
        this.unschedule(this.startCountTime); 
        this.playEffect("smallroll") 
        this.inited = false; 
        let aniNode = this.node.getChildByName("mask"); 
        let ani = aniNode.getComponent(sp.Skeleton); 
        ani.setAnimation(0, "a3", false); 
        ani.addAnimation(0, "a4", true); 
        for(let i = 0; i < 3; ++i) { 
            for(let j = 0; j <  this.elementNodeNumber; ++j) { 
                this.elementNode[i][j].active = true; 
            } 
            let rollbg = this.rollBG[i]; 
            // rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg) 
            tween(rollbg) 
                .sequence( 
                    // tween().to(0.3, {y: -3.6*this.sizec}), 
                    // tween().call(()=>{ rollbg.y = 0, this.resetRollingItemValue(i) }) 
                    tween().to(0.3, {position:v3(rollbg.position.x,-3.6*this.sizec) }), 
                    tween().call(()=>{ rollbg.position = v3(rollbg.position.x,0), this.resetRollingItemValue(i) }) 
                ) 
                .repeatForever() 
                .start() 
        } 
        this.totalTimes = 0; 
        let preDel = 0.3; 
        tween(this.node) 
            .delay(3.6) 
            .call(()=>{ 
                this.stopRolls(0); 
            }) 
            .delay(preDel) 
            .call(()=>{ 
                this.stopRolls(1); 
            }) 
            .delay(preDel) 
            .call(()=>{ 
                this.stopRolls(2); 
            }) 
            .delay(0.5) 
            .call(()=>{ 
                this.elementJS[0][0].showSpecialOper(); 
                this.elementJS[1][0].showSpecialOper(); 
                this.elementJS[2][0].showSpecialOper(); 
            }) 
            .delay(0.5) 
            .call(()=>{ 
                this.showTimes(); 
            }) 
            .delay(1.5) 
            .call(()=>{ 
                this.hidePanel(); 
            }) 
            .start() 
    }

    stopRolls (idx: any) {
        let rollbg = this.rollBG[idx]; 
        //rollbg.stopAllActions(); 
        Tween.stopAllByTarget(rollbg)
        let yy = rollbg.position.y; 
        let desIdx = Math.floor(yy/-this.sizec/1.2); 
        this.totalTimes += this.iconTimes[this._rollResultData[idx]]; 
        let val = TreasureGameProtocol.NORMAL_ITEM_COUNT + this._rollResultData[idx]; 
        this.elementJS[idx][desIdx+2].setValue(val, this.gameMainJS.getItemSpineData(val), false); 
        let dy = (desIdx+2)*-this.sizec*1.2; 
        tween(rollbg) 
            //.to(0.2, {y:dy-100}) 
            .to(0.2, {position:v3(rollbg.position.x,dy-100)}) 
            .call(()=>{ 
                this.elementJS[idx][desIdx+2].showSpecial3Ani(); 
            }) 
            //.to(0.1, {y:dy}, {easing: 'sineInOut'}) 
            .to(0.1, { position:v3(rollbg.position.x,dy)}, {easing: 'sineInOut'}) 
            .call(()=>{ 
                this.elementJS[idx][0].setValue(val, this.gameMainJS.getItemSpineData(val), false); 
                //rollbg.y = 0; 
                rollbg.position = v3(rollbg.position.x,0)
            }) 
            .start() 
    }

    showTimes () {
        if(this._jackVal > 0) {return;} 
        this.tipsLabel.string = 'x'+this.totalTimes; 
        this.tipsLabel.node.active = true; 
        //this.tipsLabel.node.x = 0; 
        //this.tipsLabel.node.y = 31; 
        this.tipsLabel.node.position = v3(0,31)
        // this.tipsLabel.node.scale = 0; 
        this.tipsLabel.node.scale = v3(0,0,0)
        //this.tipsLabel.node.stopAllActions(); 
        Tween.stopAllByTarget(this.tipsLabel.node)
        tween(this.tipsLabel.node) 
            // .to(0.2, {scale: 1.1}) 
            // .to(0.1, {scale: 1}) 
            .to(0.2, {scale: v3(1.1,1.1,1.1)}) 
            .to(0.1, {scale: v3(1,1,1)}) 
            .delay(0.5) 
            //.to(0.5, {y: -304, scale: 0.1}) 
            .to(0.5, {position:v3(this.tipsLabel.node.position.x,-304) , scale: v3(0.1,0.1,0.1)}) 
            .call(()=>{ 
                this.tipsLabel.node.active = false; 
                this.gameMainJS.showCenterWinScore(this.gameMainJS.allWinScore); 
            }) 
            .start() 
    }

    hidePanel () {
        let aniNode = this.node.getChildByName("mask"); 
        let ani = aniNode.getComponent(sp.Skeleton); 
        ani.setAnimation(0, "a5", false); 
        for(let i = 0; i < 3; ++i) { 
            for(let j = 0; j <  this.elementNodeNumber; ++j) { 
                this.elementNode[i][j].active = j == 0; 
            } 
        } 
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        tween(this.node) 
            .call(()=>{ 
               // this.rollBG[0].stopAllActions(); 
               Tween.stopAllByTarget(this.rollBG[0])
                tween(this.rollBG[0]) 
                    .to(0.1, {scale: v3(1.4,1.4,1.4)}) 
                    .to(0.2, {scale: v3(0,0,0)}) 
                    .start() 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                //this.rollBG[1].stopAllActions(); 
                Tween.stopAllByTarget(this.rollBG[1])
                tween(this.rollBG[1]) 
                    .to(0.1, {scale: v3(1.4,1.4,1.4)}) 
                    .to(0.2, {scale: v3(0,0,0)}) 
                    .start() 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                //this.rollBG[2].stopAllActions(); 
                Tween.stopAllByTarget(this.rollBG[2])
                tween(this.rollBG[2]) 
                    .to(0.1, {scale: v3(1.4,1.4,1.4)}) 
                    .to(0.2, {scale: v3(0,0,0)}) 
                    .start() 
            }) 
            .delay(0.3) 
            .call(()=>{ 
                if(this._jackVal > 0) 
                    this.gameMainJS.showCenterWinScore(this.gameMainJS.allWinScore); 
            }) 
            .start() 
        ani.setCompleteListener(()=>{ 
            ani.setCompleteListener(null); 
            this.gameMainJS.smallEnd(); 
            this.node.active = false; 
        }) 
    }

    playEffect (effName: any, needStop = false) {
        // if(needStop) 
            // cc.vv.audioMgr.stopAllEffects(); 
        // cc.vv.audioMgr.playSFX(effName);
        log("TreasureSmallPanel playEffect")
        AudioPlay.getInstance().playEffect(`audio/${effName}`, false, TREASURE_BD_NAME);
    }

}

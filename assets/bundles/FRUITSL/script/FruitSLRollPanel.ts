import { _decorator, instantiate, Label, log, Node, sp, Sprite, SpriteAtlas, tween, Tween, UIOpacity, UITransform, v2, v3 } from 'cc';
import { LBRollPanel } from '../../Hall/script/Game/LB/LBRollPanel';
import { FruitSLGameProtocol } from './FruitSLGameProtocol';
import { FruitSLItem } from './FruitSLItem';
import { FruitSLGameSence } from './FruitSLGameSence';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import GameTool from '../../../Script/Game/GameTool';
const { ccclass, menu, property } = _decorator;

//import ScenceManager from 'HNScenceManager'
const arr_posX = [-654, -328, 0, 328, 660];
const winXCShowresult = true   //中小丑是否先显示奖励分 
@ccclass('FruitSLRollPanel')
@menu('Game/FruitSL/RollPanel')
export class FruitSLRollPanel extends LBRollPanel {
    @property(Node)
    public itemLayer:Node = null;
    @property(Node)
    public endLayer:Node= null;
    @property(Node)
    public fraLayer:Node = null;
    private _bSpecialGame = false;
    @property([SpriteAtlas])
    public itemSpriteFrames :Array<SpriteAtlas>= [];
    @property(Node)
    public wheelNode :Node= null;
    @property(Node)
    public winDetail :Node= null;
    @property(Node)
    public winDetail_xc :Node= null;
    @property(sp.Skeleton)
    public rollBarLight :sp.Skeleton = null;
    @property(sp.Skeleton)
    public jokerSpine:sp.Skeleton = null;
    @property(Node)
    public wheelBarLight:Node = null;

    public wheelBlurred:Node = null
    public wheelNormal:Node = null
    public wheelBar:Node = null
    public winDetailIcons:Node = null
    public winDetailLabel:Node = null
    public winDetailIcons_xc:Node = null
    public winDetailLabel_xc:Node = null
    public wheelArrowLight:Node = null
    public isPlayStartSound = false
    public wildTimes = 0
    public isWheelTurn = false; 
    public wheelSpeed = 12; 
    public wheelCircles = 0; 
    public wheelEndAngle = 0; 
    public resultIcons = []; 
    public resultNodes = []; 
    public elementJS: Array<Array<FruitSLItem>> = []
    initLists () {
        this.SPECIAL_ICON = FruitSLGameProtocol.SPECIAL_ICON 
        this.wheelBlurred = this.wheelNode.getChildByName("wheel_01"); 
        this.wheelNormal = this.wheelNode.getChildByName("wheel_02"); 
        this.wheelBar = this.wheelNode.getChildByName("wheel_center").getChildByName("bar").getChildByName("detail"); 
        this.winDetailIcons = this.winDetail.getChildByName("icons"); 
        this.winDetailLabel = this.winDetail.getChildByName("label"); 

        this.winDetailIcons_xc = this.winDetail_xc.getChildByName("icons"); 
        this.winDetailLabel_xc = this.winDetail_xc.getChildByName("label"); 
        
        this.wheelArrowLight = this.wheelNode.getChildByName("wheel_center").getChildByName("wheel_arrow").getChildByName("light"); 
        this.isPlayStartSound = false; 
        this.wildTimes = 0; 
        this.isWheelTurn = false; 
        this.wheelSpeed = 12; 
        this.wheelCircles = 0; 
        this.wheelEndAngle = 0; 
        this.resultIcons = []; 
        this.resultNodes = []; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            this.elementNode[i] = []; 
            this.elementJS[i] = []; 
            this.tempValue[i] = []; 
            this.rollBG[i].active = false; 
            for(let j = 0; j < this.maxRolItemlLen-5; ++j) { 
                this.tempValue[i][j] = this.getRandomValue(); 
            } 
            for(let j = this.maxRolItemlLen-5; j < this.maxRolItemlLen; ++j) { 
                this.tempValue[i][j] = this.tempValue[i][j-12]; 
            } 
            for(let j = 0; j < this.maxRolItemlLen; ++j) { 
                let item:Node = instantiate(this.itemClone); 
               // item.y = (this.maxRolItemlLen - 3 - j)*(this.sizec); 
                item.position = v3(item.position.x,(this.maxRolItemlLen - 3 - j)*(this.sizec))
                item.parent = this.rollBG[i]; 
                item.active = true; 
                this.elementNode[i][j] = item; 
                this.elementJS[i][j] = this.elementNode[i][j].getComponent(FruitSLItem); 
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames); 
            } 
        } 
    }
    public goldTimes = [50, 100, 200, 500, 1000, 2000, 5000, 10000]; 
    public endNode :Array<Array<Node>>= []; 
    public endNodeJS :Array<Array<FruitSLItem>>= []; 
    initOthers () {
        this.goldTimes = [50, 100, 200, 500, 1000, 2000, 5000, 10000]; 
        this.endNode = []; 
        this.endNodeJS = []; 
        this.endLayer.removeAllChildren(); 
        this.fraLayer.removeAllChildren(); 
        for(let i = 0; i < this.MAX_ROW_NUM; ++i) { 
            this.endNode[i] = []; 
            this.endNodeJS[i] = []; 
            for(let j = 0; j < this.MAX_COL_NUM; ++j) { 
                let item = instantiate(this.itemClone); 
                // item.x = arr_posX[j]; 
                // item.y = (1-i)*(this.sizec); 
                item.position = v3(arr_posX[j], (1-i)*(this.sizec))
                item.parent = this.endLayer; 
                item.active = false; 
                this.endNode[i][j] = item; 
                this.endNodeJS[i][j] = this.endNode[i][j].getComponent(FruitSLItem); 
                this.endNodeJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames); 
            } 
        } 
        for (let i = 0; i < this.MAX_COL_NUM; i++) { 
            let icon:Node = instantiate(this.itemClone); 
            // icon.x = arr_posX[i]; 
            // icon.y = 0; 
            icon.position = v3(arr_posX[i],0)
            icon.parent = this.fraLayer; 
            icon.active = true; 
            this.resultNodes[i] = icon; 
            this.resultIcons[i] = icon.getComponent(FruitSLItem); 
            this.resultIcons[i].setValue(0, this.itemSpines, this.itemSpriteFrames, true); 
        } 
        this.endLayer.active = false; 
        this.fraLayer.active = true; 
    }

    resetView () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let rollbg = this.rollBG[i]; 
            rollbg.active = false; 
           // rollbg.y = 0; 
            rollbg.position = v3(rollbg.position.x ,0)
            //rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg)
        } 
    }

    getRandomValue (value:any = null) {
        return Math.floor(Math.random()*100) % 7; 
    }

    startRollActions () {
        this.itemLayer.active = true; 
        this.endLayer.active = false; 
        this.fraLayer.active = false; 
        // if (!this.isPlaying("start") && !this.isPlayStartSound) { 
        //     this.playEffect("start", true, 0.4); 
        //     this.isPlayStartSound = true; 
        // } else { 
        //     this.resumeEffect("start"); 
        // } 
        if (!this.isPlaying("start") && !this.isPlayStartSound) { 
            this.playEffect("start", true, 0.4); 
            this.isPlayStartSound = true; 
        } else { 
            this.resumeEffect("start"); 
        } 
        this.bGameEnd = false; 
       // this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        this.resetItemCounts(); 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let rollbg = this.rollBG[i]; 
            rollbg.active = true; 
           // rollbg.y = 0; 
            rollbg.position = v3(rollbg.position.x ,0)
            //rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg)
            for(let j = 4; j < 9; ++j) { 
                this.tempValue[i][j] = this.tempValue[i][j+12]; 
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames); 
            } 
            tween(rollbg) 
                .sequence( 
                    // tween().to(1.5, {y: -12*this.sizec}), 
                    // tween().call(()=>{ rollbg.y = 0, this.resetRollingItemValue(i) }) 

                    // tween().to(1.5, {position:v3(rollbg.position.x,-12*this.sizec) }),
                    // tween().call(()=>{ 
                    //     tween().to(0, {position:v3(rollbg.position.x,0)}), 
                    //     this.resetRollingItemValue(i)
                    //  }) //.start()

                    tween().to(1.5, {position:v3(rollbg.position.x,-12*this.sizec) }),
                    tween().call(()=>{ 
                        rollbg.position =v3(rollbg.position.x,0), 
                        this.resetRollingItemValue(i)
                     }) 
                ) 
                .repeatForever() 
                .start() 
            this.resultIcons[i].node.active = false; 
        } 
        this._startRollTime = new Date().getTime(); 
        this.wheelArrowLight.active = false; 
        this.wheelBarLight.active = false; 
        this.rollBarLight.node.active = false; 
        //this.winDetail.stopAllActions(); 
        Tween.stopAllByTarget(this.winDetail)
        this.winDetail.getComponent(UIOpacity).opacity = 0; 
        //小丑用的
        Tween.stopAllByTarget(this.winDetail_xc)
        this.winDetail_xc.getComponent(UIOpacity).opacity = 0; 
        this.winDetail_xc.active = true
        
        this.jokerSpine.setAnimation(0, "1 idle", true); 
    }
    public FreeCount = 0
    openPrizes (justEnd: any, bQuick: any) {
        if(this.bGameEnd == true) { 
            return; 
        } 
        let endTime = new Date().getTime(); 
        let leftTime = this._startRollTime - endTime + 1000; 
        this.delayTime = 0.2; 
        if(bQuick) { 
            leftTime -= 500; 
        } 
        if(leftTime < 0 || justEnd) { 
            leftTime = 0; 
        } 
        if(justEnd) { 
            this.delayTime = 0; 
        } 
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
       // tween(this.node).stop()
        this.bQuick = bQuick; 
        this.FreeCount = 0; 
        if(bQuick || justEnd) { 
            for(let i = 0;i < this.MAX_COL_NUM; ++i) { 
                tween(this.node) 
                    .delay(leftTime/1000) 
                    .call(()=>{ 
                        this.quickEnd(i); 
                        if(i >= 4) { 
                            this.delayShowPrizes(600); 
                        } 
                    }) 
                    .start() 
            } 
            return; 
        } 
        tween(this.node) 
            .delay(leftTime/1000) 
            .call(()=>{ 
               this.rollEnds(0); 
            }) 
            .start() 
    }

    setItemColInfo (i: any, dIdx: any) {
        for(let j = this.maxRolItemlLen-5; j < this.maxRolItemlLen; ++j) { 
            this.elementNode[i][j-this.maxRolItemlLen+dIdx-1].active = true; 
            this.elementNode[i][j].active = true; 
            this.tempValue[i][j] = this.tempValue[i][j-this.maxRolItemlLen+dIdx-1]; 
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames); 
        } 
        this.playEffect("line"+i); 
    }

    resetRollingItemValue (i: any) {
        for(let j = 0; j < this.maxRolItemlLen; ++j) { 
            this.tempValue[i][j] = i == 2 ? Math.floor(Math.random()*100) % 8 : this.getRandomValue(); 
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames); 
        } 
        // for(let h = 0; h < this.MAX_COL_NUM; h++) { 
        //   //  this.resultIcons[i].y = 0; 
        //     this.resultIcons[h].node.position = v3(this.resultIcons[h].node.position.x ,0)
        // } 
        for(let i = 0; i < this.MAX_COL_NUM; i++) {
            this.resultIcons[i].node.position = v3(this.resultIcons[i].node.position.x ,0)
        }
    }

    resetLargeRollingItemValue () {
    }

    quickEnd (i: any) {
        if(i >= this.MAX_COL_NUM) { 
            return; 
        } 
        let rollbg = this.rollBG[i]; 
        //rollbg.stopAllActions(); 
        Tween.stopAllByTarget(rollbg)
        log(" quickEnd 》》》》》》 quickEnd")
        rollbg.active = false; 
        this.fraLayer.active = true; 
        this.resultIcons[i].node.active = true; 
        let nodeY = this.resultIcons[i].node.position.y; 
        tween(this.resultIcons[i].node) 

            // .to(0.1, {y: nodeY - 25}) 
            // .to(0.1, {y: nodeY}, {easing: 'sineInOut'}) 
            .to(0.1 ,{position : v3(this.resultIcons[i].node.position.x ,nodeY - 25)})
            .to(0.1 ,{position : v3(this.resultIcons[i].node.position.x ,nodeY)}, {easing: 'sineInOut'})
            .call(()=>{ 
               // rollbg.y = 0; 
                rollbg.position = v3(rollbg.position.x,0)
               // if (this.isPlaying("start")) { 
                    this.pauseEffect("start"); 
               // } 
            }) 
            .start() 
    }

    justEnd (i: any) {
        if(i >= this.MAX_COL_NUM) { 
            return; 
        } 
        let rollbg = this.rollBG[i]; 
        //rollbg.stopAllActions(); 
        Tween.stopAllByTarget(rollbg)

        log(" justEnd 》》》》》》 justEnd")
        let yy = rollbg.position.y; 
        let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy/-this.sizec); 
        for(let j = destIdx-3; j >= destIdx-6; --j) { 
            this.tempValue[i][j] = this.tempValue[i][j-destIdx+6]; 
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames); 
        } 
        let destY = (this.maxRolItemlLen - destIdx+1) * -this.sizec; 
        let lastTime = (yy - destY + 50)/this.sizec/12*0.5; 
        tween(rollbg) 
            //.to(lastTime, { y: destY-50}) 
            .to(lastTime, { position:v3(rollbg.position.x,destY-50)}) 
            .call(()=>{ 
                this.hotRolls(i+1); 
            }) 
            //.to(0.1, {y: destY}, {easing: 'sineInOut'}) 
            .to(0.1, {position:v3(rollbg.position.x,destY)}, {easing: 'sineInOut'}) 
            .call(()=>{ 
                this.setItemColInfo(i, destIdx); 
                //rollbg.y = 0
                rollbg.position = v3(rollbg.position.x ,0)
            }) 
            .start() 
    }
    public aniNode : Node = null
    hotRolls (i: any) {
        if(i >= this.MAX_COL_NUM) { 
            let delayTime = 600; 
            this.delayShowPrizes(delayTime); 
            return; 
        } 
        this.playLPEffect("hotroll"); 
        let rollbg = this.rollBG[i]; 
        log(" hotRolls 》》》》》hotRolls")
        //rollbg.stopAllActions(); 
        Tween.stopAllByTarget(rollbg)
        this.aniNode.active = true; 
        //this.aniNode.x = arr_posX[i]; 
        this.aniNode.position = v3(arr_posX[i],this.aniNode.position.y)
        let yy = rollbg.position.y; 
        let lessY = yy + 12*this.sizec; 
        let lastTime = lessY/this.sizec/12*0.3; 
        tween(rollbg) 
            //.to(lastTime, {y: -12*this.sizec}) 
            .to(lastTime, {position:v3(rollbg.position.x ,-12*this.sizec)}) 
            .sequence( 
              //  tween().call(()=>{ rollbg.y = 0, this.resetRollingItemValue(i) }), 
              //   tween().to(0.5, {y: -12*this.sizec}) 
                // tween().call(()=>{ tween().to(0,{position:v3(rollbg.position.x ,0 )}) , this.resetRollingItemValue(i) }), 
                // tween().to(0.5, { position:v3(rollbg.position.x , -12*this.sizec )})
                tween().call(() => { rollbg.position = v3(rollbg.position.x, 0), this.resetRollingItemValue(i) }),
                tween().to(0.5, { position: v3(rollbg.position.x, -12 * this.sizec) })
            ) 
            .repeatForever() 
            .start() 
        tween(this.node) 
            .delay(2) 
            .call(()=>{ 
                this.aniNode.active = false; 
                this.justEnd(i); 
            }) 
            .start() 
    }

    rollEnds (i: any) {
        if(i == 0) { 
            ///ScenceManager.Instance().getGameComponent().onGameEnd(); 
            this.node.parent.getComponent(FruitSLGameSence).onGameEnd()
            this.fraLayer.active = true; 
        } 
        if(i > 4) { 
            let delayTime = 600; 
            this.delayShowPrizes(delayTime); 
            if (this.isPlaying("start")) { 
                this.pauseEffect("start"); 
            } 
            return; 
        } 
        this.playEffect("line"); 
        let rollbg = this.rollBG[i]; 
        log(" rollEnds rollEnds")
        //rollbg.stopAllActions(); 
        Tween.stopAllByTarget(rollbg)
        rollbg.active = false; 
        
        this.resultIcons[i].node.active = true; 
        let nodeY = this.resultIcons[i].node.position.y; 
        tween(this.resultIcons[i].node) 
            // .to(0.1, {y: nodeY - 25}) 
            // .to(0.1, {y: nodeY}, {easing: 'sineInOut'}) 
            .to(0.1, {position:v3(this.resultIcons[i].node.position.x,nodeY - 25) }) 
            .to(0.1, {position:v3(this.resultIcons[i].node.position.x,nodeY)}, {easing: 'sineInOut'}) 
            .call(()=>{ 
               
                this.rollEnds(i+1); 
               // rollbg.y = 0; 
               rollbg.position = v3(rollbg.position.x,0)
              
            }) 
            .start() 
    }

    wheelRoll () {
    
        let angle = 0; 
        if (this.wildTimes == 100) { 
            angle = 360; 
        } else if (this.wildTimes == 25) { 
            angle = 45; 
        } else if (this.wildTimes == 3) { 
            angle = 90; 
        } else if (this.wildTimes == 10) { 
            angle = 135; 
        } else if (this.wildTimes == 50) { 
            angle = 180; 
        } else if (this.wildTimes == 15) { 
            angle = 225; 
        } else if (this.wildTimes == 2) { 
            angle = 270; 
        } else if (this.wildTimes == 5) { 
            angle = 315; 
        } 
        let extraTime = angle / 1080; 
        angle = angle - (Math.abs(angle) < 90 ? 360 : 0); 
    
        // let endAction = rotateBy(3.0, angle).easing(easeQuinticActionOut(0));//easeQuinticActionOut 

        //let action = rotateBy(5, -5400); 
        //this.wheelBlurred.runAction(action); 
        tween(this.wheelBlurred)
            .by(5, { angle:  5400 })    // 使用 `by` 方法来实现 `rotateBy` -5400
            .start();

        this.wheelEndAngle = angle; 
        //this.wheelNormal.runAction(cc.spawn(cc.fadeOut(0.25), cc.rotateBy(2, -2160))); 
        tween(this.wheelNormal)
            .by(2, { angle: 2160 })   // 在 2 秒内旋转 -2160 度，相当于 rotateBy
            .start();
        tween(this.wheelNormal.getComponent(UIOpacity))
            .to(0.25, { opacity: 0 })  // 使透明度在 0.25 秒内变为 0，相当于 fadeOut
            .start();
        // this.wheelBar.runAction(cc.sequence(cc.rotateBy(5, -5400), cc.rotateBy(3.0, angle).easing(cc.easeQuinticActionOut(0)))); 
        tween(this.wheelBar)
            .sequence(
                tween().by(5, { angle: 5400 }), // 旋转 -5400 度，持续 5 秒
                tween().by(3.0, { angle: angle }, { easing: 'quintOut' }) // 旋转 `angle` 度，持续 3 秒，使用五次方缓动缓出效果
            )
            .start();


       this.wheelBarLight.active = true; 
        this.playEffect("wheelstart"); 
        this.playEffect("wheel_rolling", true); 
        //this.wheelNode.stopAllActions(); 
        Tween.stopAllByTarget(this.wheelNode)
        tween(this.wheelNode) 
            .delay(2.0) 
            .call(()=> { 
                this.wheelNormal.angle = 0; 
                //  this.wheelNormal.runAction(cc.spawn(cc.fadeIn(0.25), cc.rotateBy(3, -3240))); 
                tween(this.wheelNormal.getComponent(UIOpacity))
                    .to(0.25, { opacity: 255 }) // 使用 `to` 方法来实现 `fadeIn`
                    .start();
                tween(this.wheelNormal)
                    .by(3, { angle: 3240 })    // 使用 `by` 方法来实现 `rotateBy` -3240
                    .start();
            }) 
            .delay(2) 
            .call(()=>{ 
            }) 
            .delay(1) 
            .call(()=>{ 
                this.wheelNormal.angle = 0; 
               // this.wheelNormal.runAction(endAction); 
                //this.wheelNormal.runAction(rotateBy(3.0, angle).easing(easeQuinticActionOut(0)))
                tween(this.wheelNormal)
                    .by(3.0, { angle: angle }, { easing: 'quintOut' }) // `quintOut` 对应于 easeQuinticActionOut
                    .start();
                this.stopEffect("wheel_rolling"); 
                this.playEffect("wheel_end2"); 
            }) 
            .delay(2) 
            .call(()=>{ 
                this.wheelArrowLight.active = true; 
                this.playEffect("wheel_arrow_light"); 
                this.jokerSpine.clearTracks(); 
                this.jokerSpine.setAnimation(0, "3 end spin multiplier wheel", false); 
                this.jokerSpine.setAnimation(0, "win with a high multiplier_start", false); 
                this.jokerSpine.addAnimation(0, "win with a high multiplier_loop1", true); 
            }) 
            .delay(1) 
            .call(()=>{ 
                tween(this.node) 
                .call(()=>{ 
                    this.beforeShowPrize(); 
                    this.winDetail_xc.active = false
                    // for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
                    //     for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                    //         this.endNode[j][i].active = false 
                    //         this.endNodeJS[j][i].showNormal(); 
                    //     } 
                    // } 
                    this.showPrizes(); 
                }) 
                .delay(0.3) 
                .call(()=>{ 
                    //ScenceManager.Instance().getGameComponent().showGameWinScore(); 
                    this.node.parent.getComponent(FruitSLGameSence).showGameWinScore(); 
                    this.bGameEnd = true; 
                }) 
                .delay(0.3) 
                .call(()=>{ 
                    // ScenceManager.Instance().getGameComponent().setWheelRuning(false); 
                    // ScenceManager.Instance().getGameComponent().showGameEnd(); 
                    this.node.parent.getComponent(FruitSLGameSence).setWheelRuning(false); 
                    this.node.parent.getComponent(FruitSLGameSence).showGameEnd(); 
                }) 
                .start() 
            }) 
            .start(); 
    }

    delayShowPrizes (delayTime: any) {
       
        let extraDelayTime = 0.1 
        if (this.winScore <= 0){ 
            tween(this.node) 
            .call(()=>{ 
                this.beforeShowPrize(); 
               // ScenceManager.Instance().getGameComponent().showGameWinScore(); 
                this.node.parent.getComponent(FruitSLGameSence).showGameWinScore(); 
                this.bGameEnd = true;
                
                
                this.showPrizes(); 
            }) 
            .delay(extraDelayTime) 
            .call(()=>{ 
                //ScenceManager.Instance().getGameComponent().showGameEnd(); 
                this.node.parent.getComponent(FruitSLGameSence).showGameEnd(); 
            }) 
            .start() 
            return; 
        } 
        if (this.wildTimes > 0 && this.isWheelTurn) { 
            this.isWheelTurn = false; 
            //ScenceManager.Instance().getGameComponent().setWheelRuning(true); 

            let winScore = 0; 
            if(winXCShowresult){
                let tempScore =    this.node.parent.getComponent(FruitSLGameSence).gameEndData; 
                winScore = tempScore.m_lottery_size/this.wildTimes   //this.wildTimes
                this.showPrizes_xiaochou(); 
            }
          
            this.node.parent.getComponent(FruitSLGameSence).setWheelRuning(true)
           
           
            // for (let i = 0; i < this.m_line_icon; i++) { 
            //     if (this.m_line_icon < 8) { 
            //         winScore += this._rollResultData.m_chip_size * FruitSLGameProtocol.ITEM_TIMES[iconNum - 3][this.m_line_icon[i]] / 10; 
            //     } 
            // } 
            // for (let i = 0; i < this.m_line_icon.length; i++) { ///
            //     if (this.m_line_icon.length < 8) { 
            //         let iconNum = this.m_line_size[0] 
            //         log("此物有毒 转盘转动错误值  iconNum = "+iconNum)
            //         winScore += this._rollResultData.m_chip_size * FruitSLGameProtocol.ITEM_TIMES[iconNum - 3][this.m_line_icon[i]] / 10; 
            //     } 
            // } 
           // ScenceManager.Instance().getGameComponent().changeGameWinScore(winScore); 
            this.node.parent.getComponent(FruitSLGameSence).changeGameWinScore(winScore)
            tween(this.node) 
                .call(()=>{ 
                    this.jokerSpine.clearTracks(); 
                    this.jokerSpine.setAnimation(0, "3 start spin multiplier wheel", false); 
                    this.jokerSpine.setCompleteListener((event)=>{ 
                        this.jokerSpine.setCompleteListener(null) 
                        let animName = event.animation.name; 
                        if (animName == "3 start spin multiplier wheel") { 
                            this.jokerSpine.addAnimation(1, "3 loop spin multiplier wheel", true); 
                        } 
                    }) 
                }) 
                .delay(0.7) 
                .call(()=>{ 
                    this.wheelRoll();  
                }) 
                .start() 
        } else { 
            tween(this.node) 
                .delay(delayTime/1000) 
                .call(()=>{ 
                    this.beforeShowPrize(); 
                }) 
                .call(()=>{ 
                    // ScenceManager.Instance().getGameComponent().showGameWinScore(); 
                    this.node.parent.getComponent(FruitSLGameSence).showGameWinScore()
                    this.bGameEnd = true; 
                    this.showPrizes(); 
                }) 
                .delay(extraDelayTime) 
                .call(()=>{ 
                   /// ScenceManager.Instance().getGameComponent().showGameEnd(); 
                   this.node.parent.getComponent(FruitSLGameSence).showGameEnd()
                }) 
                .start() 

              
        } 
    }

    beforeShowPrize () {
        this.endLayer.active = true; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.endNode[j][i].active = false 
                this.endNodeJS[j][i].showNormal(); 
            } 
        } 
        this.fraLayer.active = true; 
        this.itemLayer.active = false; 
        if (this.winScore > 0) { 
            this.rollBarLight.node.active = true; 
        } 
    }

    showSpecialPrize () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                if(this._hasSpecial) { 
                   // this.endNodeJS[j][i].showSpecialAni(false); 
                   this.endNodeJS[j][i].showSpecialAni(); 
                } 
            } 
        } 
    }

    showPrizes () {
        if(winXCShowresult){
            if( this.wildTimes <= 0){
                for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
                    this.resultIcons[i].showLightAni(); 
                } 
            }
        }else{
            for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
                this.resultIcons[i].showLightAni(); 
            } 
        }
       
      
        if (this.winScore > 0) 
            this.showWinDetail(0); 
        tween(this.node) 
            .delay(2.5) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.5) 
            .call(()=>{ 
                this.showLines(0); 
            }) 
            .start(); 
    }

    showLines (iIndex: any) {
        if(iIndex >= this._lineCount) { 
            this.showPrizes(); 
            return; 
        } 
        this.showWinDetail(iIndex); 
        tween(this.node) 
            .delay(2.5) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.5) 
            .call(()=>{ 
                this.showLines(iIndex+1); 
            }) 
            .start(); 
    }
    //public iconNum = 0
    showWinDetail (iIndex: any) {
        let hWild = false; 
        let wildIndex = 0; 
        let iconType = this.m_line_icon[iIndex] 
        let iconNum = this.m_line_size[iIndex] 
      
        this.winDetailIcons.removeAllChildren(); 
        for (let i = 0; i < this.MAX_COL_NUM; i++) { 
            if (this._rollResultData.m_desk_data[i] == iconType || this._rollResultData.m_desk_data[i] == FruitSLGameProtocol.WILD_ICON) { 
                if(winXCShowresult){
                    if(this.wildTimes <= 0 ){
                        this.resultIcons[i].showLightAni(); 
                    }
                }else{
                    this.resultIcons[i].showLightAni(); 
                }
               
                if (this._rollResultData.m_desk_data[i] == FruitSLGameProtocol.WILD_ICON) { 
                    hWild = true; 
                    wildIndex = Math.floor(iconNum / 2); 
                } 
            } 
        } 
        let iconWidth = 0; 
        let normalIconW = 0; 
        for (let i = 0; i < iconNum; i++) { 
            let icon = instantiate(this.resultNodes[0].getChildByName("icon")); 
            icon.scale = v3(0.1,0.1,0.1) ; 
            let spriteFrame = this.itemSpriteFrames[iconType].getSpriteFrame(FruitSLGameProtocol.ITEM_NAMES[iconType]); 
            if (wildIndex > 0 && wildIndex == i) { 
                icon.scale =v3( 0.08, 0.08, 0.08); 
                spriteFrame = this.itemSpriteFrames[FruitSLGameProtocol.WILD_ICON].getSpriteFrame(FruitSLGameProtocol.ITEM_NAMES[FruitSLGameProtocol.WILD_ICON]); 
            } 
            icon.getComponent(Sprite).spriteFrame = spriteFrame; 
            icon.parent = this.winDetailIcons; 
            icon.active = true; 
            if (i == 0) { 
               // icon.x = (-0.5 * ((icon.width + 40) * icon.scale)); 
                let iconPosX = (-0.5 * ((icon.getComponent(UITransform).width + 40) * icon.scale.x)); 
                icon.position = v3(iconPosX ,icon.position.y)
                normalIconW = (icon.getComponent(UITransform).width + 40) * icon.scale.x; 
            } else { 
               // icon.x = normalIconW * (-(i - 0) - 0.5) + 0; 
               let iconposX = normalIconW * (-(i - 0) - 0.5) + 0; 
               icon.position = v3(iconposX , icon.position.y)
            } 
            //iconWidth += icon.width * icon.scale; 
            iconWidth =iconWidth + icon.getComponent(UITransform).width * icon.scale.x; 
        } 
        let betScore = Number(GameTool.formatString2Score(this._rollResultData.m_chip_size)) ; 
        this.winDetailLabel.position = v3(this.winDetailIcons.position.x,this.winDetailLabel.position.y) 
        let str = GameTool.formatString2Score(this.winScore); //"R$ " +
        if (wildIndex > 0) { 
            betScore = this._rollResultData.m_chip_size * FruitSLGameProtocol.ITEM_TIMES[iconNum - 3][iconType] / 10; 
            str = GameTool.formatString2Score(betScore) + " x " + this.wildTimes + " = " + GameTool.formatString2Score(betScore * this.wildTimes); 
        } 
        this.winDetailLabel.getComponent(Label).string = str; 
        //this.winDetailLabel.getComponent(Label)._forceUpdateRenderData(true); 
        this.winDetailLabel.getComponent(Label).updateRenderData(true); 
        this.winDetail.getComponent(UIOpacity).opacity = 0; 
        
        tween(this.winDetail)  
            .call(()=>{ 
                let allWidth = iconWidth + this.winDetailLabel.getComponent(UITransform).width 
                if (this.winDetail.getComponent(UITransform).width < allWidth) { 
                    // // this.winDetailIcons.x = -(this.winDetail.getComponent(UITransform).width / 2 - iconWidth); 
                    // // this.winDetailLabel.x = this.winDetailIcons.x; 
                    // let winDetailIconsX = this.winDetailIcons.position.x -(this.winDetail.getComponent(UITransform).width / 2 - iconWidth); 
                    // this.winDetailLabel.position = v3(winDetailIconsX ,this.winDetailLabel.position.y) 
                } else if (this.winDetailLabel.getComponent(UITransform).width > iconWidth) { 
                    // let interval = (this.winDetailLabel.getComponent(UITransform).width - iconWidth) / 2; 
                    // // this.winDetailIcons.x = -interval; 
                    // // this.winDetailLabel.x = this.winDetailIcons.x; 
                    // let winDetailIconsX = this.winDetailIcons.position.x -interval; 
                    // this.winDetailLabel.position =v3(winDetailIconsX,this.winDetailLabel.position.y) 
                } else if (this.winDetailLabel.getComponent(UITransform).width < iconWidth) { 
                    let interval = (iconWidth - this.winDetailLabel.getComponent(UITransform).width) / 2; 
                    // this.winDetailIcons.x = interval; 
                    // this.winDetailLabel.x = this.winDetailIcons.x; 
                    this.winDetailIcons.position = v3(interval, this.winDetailIcons.position.y); 
                    this.winDetailLabel.position= v3(this.winDetailIcons.position.x,this.winDetailLabel.position.y); 
                } 
            }) 
            //.to(0.3, {opacity: 255}) 
           // .delay(2.0) 
           // .to(0.3, {opacity: 0}) 
            .start() 

        tween(this.winDetail.getComponent(UIOpacity))
            .to(0.3, {opacity: 255}) 
            .delay(2.0) 
            .to(0.3, {opacity: 0}) 
            .start() 
        this.playEffect("light"); 
    }
    public _singleLineBet = 0
    setItemDatas (itemData: any) {
       // this._singleLineBet = ScenceManager.Instance().getGameComponent().getSingleLineBet(); 
       //this._singleLineBet = this.node.parent.getComponent(FruitSLGameSence).getSingleLineBet();
        for(let j = 0; j < this.MAX_COL_NUM; ++j) { 
            this.resultIcons[j].setValue(itemData[j], this.itemSpines, this.itemSpriteFrames, true); 
        } 
    }

    public m_line_icon = []
    public m_line_size = []
    public winScore = 0
    setRollDatas (msg: any, bSpecialGame: any = false) {
        this._rollResultData = msg; 
        this.setItemDatas(msg.m_desk_data); 
        this.m_line_icon = msg.m_line_icon; 
        this.m_line_size = msg.m_line_size; 
        this._lineTimes = msg.m_line_times; 
        this._lineCount = 0; 
        for (let i = 0; i < 2; i++) { 
            if (this.m_line_size[i] > 0) { 
                this._lineCount++; 
            } 
        } 
        this.wildTimes = msg.m_wildTimes; 
        this.isWheelTurn = this.wildTimes > 0; 
        this.winScore = msg.m_lottery_size 
        this.analyzeLinesData(); 
        this.doOthersWithResultData(); 
    }

    doOthersWithResultData () {
        let data = this._rollResultData.m_desk_data; 
        let itemData = [0, 0, 0, 0, 0, 0, 0, 0] 
        for(let i = 0; i < FruitSLGameProtocol.WILD_ICON; ++i) { 
            itemData[data[i]]++; 
        } 
        if (itemData[FruitSLGameProtocol.WILD_ICON] > 0) 
        { 
            for(let i = 0; i < FruitSLGameProtocol.WILD_ICON; ++i) { 
                itemData[data[i]]++; 
            } 
        } 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            if (itemData[data[i]] >= 3 || data[i] == FruitSLGameProtocol.WILD_ICON) { 
                this.resultIcons[i].setCount(data[i] + 1) 
            } 
            else { 
                this.resultIcons[i].setCount(0) 
            } 
        } 
    }

    resetItemsShow () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.endNodeJS[j][i].resetShow(); 
            } 
        } 
    }

    playEffect(effName: any, isloop: any = false, volume: any = 1, needStop = false) {
        this.node.parent.getComponent(FruitSLGameSence).playEffect(effName, isloop, volume, needStop)
    }
    stopEffect (effName: any) {
        // ScenceManager.Instance().getGameComponent().stopEffect(effName); 
        this.node.parent.getComponent(FruitSLGameSence).stopEffect(effName)
    }

    pauseEffect (effName: any) {
        // ScenceManager.Instance().getGameComponent().pauseEffect(effName); 
        this.node.parent.getComponent(FruitSLGameSence).pauseEffect(effName)
    }

    resumeEffect (effName: any) {
        // ScenceManager.Instance().getGameComponent().resumeEffect(effName); 
        this.node.parent.getComponent(FruitSLGameSence).resumeEffect(effName)
    }

    isPlaying (effName: any) {
        // return ScenceManager.Instance().getGameComponent().isPlaying(effName); 
        return true;
    }

    update (dt: any) {
    }



    showPrizes_xiaochou () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            this.resultIcons[i].showLightAni(); 
        } 
        if (this.winScore > 0) 
            this.showWinDetail_xiaochou(0); 
        tween(this.node) 
            .delay(2.5) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.5) 
            .call(()=>{ 
                this.showLines_xiaochou(0); 
            }) 
            .start(); 
    }

    showLines_xiaochou (iIndex: any) {
        if(iIndex >= this._lineCount) { 
            this.showPrizes_xiaochou(); 
            return; 
        } 
        this.showWinDetail_xiaochou(iIndex); 
        tween(this.node) 
            .delay(2.5) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.5) 
            .call(()=>{ 
                this.showLines_xiaochou(iIndex+1); 
            }) 
            .start(); 
    }
    //public iconNum = 0
    showWinDetail_xiaochou (iIndex: any) {
        let hWild = false; 
        let wildIndex = 0; 
        let iconType = this.m_line_icon[iIndex] 
        let iconNum = this.m_line_size[iIndex] 
      
        this.winDetailIcons_xc.removeAllChildren(); 
        for (let i = 0; i < this.MAX_COL_NUM; i++) { 
            if (this._rollResultData.m_desk_data[i] == iconType || this._rollResultData.m_desk_data[i] == FruitSLGameProtocol.WILD_ICON) { 
                this.resultIcons[i].showLightAni(); 
                if (this._rollResultData.m_desk_data[i] == FruitSLGameProtocol.WILD_ICON) { 
                    hWild = true; 
                    wildIndex = Math.floor(iconNum / 2); 
                } 
            } 
        } 
        let iconWidth = 0; 
        let normalIconW = 0; 
        for (let i = 0; i < iconNum; i++) { 
            let icon = instantiate(this.resultNodes[0].getChildByName("icon")); 
            icon.scale = v3(0.1,0.1,0.1) ; 
            let spriteFrame = this.itemSpriteFrames[iconType].getSpriteFrame(FruitSLGameProtocol.ITEM_NAMES[iconType]); 
            if (wildIndex > 0 && wildIndex == i) { 
                icon.scale =v3( 0.08, 0.08, 0.08); 
                spriteFrame = this.itemSpriteFrames[FruitSLGameProtocol.WILD_ICON].getSpriteFrame(FruitSLGameProtocol.ITEM_NAMES[FruitSLGameProtocol.WILD_ICON]); 
            } 
            icon.getComponent(Sprite).spriteFrame = spriteFrame; 
            icon.parent = this.winDetailIcons_xc; 
            icon.active = true; 
            if (i == 0) { 
                let iconPosX = (-0.5 * ((icon.getComponent(UITransform).width + 40) * icon.scale.x)); 
                icon.position = v3(iconPosX ,icon.position.y)
                normalIconW = (icon.getComponent(UITransform).width + 40) * icon.scale.x; 
            } else { 
               let iconposX = normalIconW * (-(i - 0) - 0.5) + 0; 
               icon.position = v3(iconposX , icon.position.y)
            } 
            iconWidth =iconWidth + icon.getComponent(UITransform).width * icon.scale.x; 
        } 
        let betScore = Number(GameTool.formatString2Score(this._rollResultData.m_chip_size)) ; 
        this.winDetailLabel_xc.position = v3(this.winDetailIcons_xc.position.x,this.winDetailLabel_xc.position.y) 
        let str = GameTool.formatString2Score(this.winScore/this.wildTimes); //"R$ " +
        this.winDetailLabel_xc.getComponent(Label).string = str; 
        this.winDetailLabel_xc.getComponent(Label).updateRenderData(true); 
        this.winDetail_xc.getComponent(UIOpacity).opacity = 0; 
        
        tween(this.winDetail_xc)  
            .call(()=>{ 
                let allWidth = iconWidth + this.winDetailLabel_xc.getComponent(UITransform).width 
                if (this.winDetail_xc.getComponent(UITransform).width < allWidth) { 
                   
                } else if (this.winDetailLabel_xc.getComponent(UITransform).width > iconWidth) { 
                 
                } else if (this.winDetailLabel_xc.getComponent(UITransform).width < iconWidth) { 
                    let interval = (iconWidth - this.winDetailLabel_xc.getComponent(UITransform).width) / 2; 
                    this.winDetailIcons_xc.position = v3(interval, this.winDetailIcons_xc.position.y); 
                    this.winDetailLabel_xc.position= v3(this.winDetailIcons_xc.position.x,this.winDetailLabel_xc.position.y); 
                } 
            }) 
            .start() 

        tween(this.winDetail_xc.getComponent(UIOpacity))
            .to(0.3, {opacity: 255}) 
            .delay(2.0) 
            .to(0.3, {opacity: 0}) 
            .start() 
        this.playEffect("light"); 
    }
}

import { _decorator, Node, Label, instantiate, v2, v3, Tween, tween } from 'cc';
import { LBRollPanel } from '../../Hall/script/Game/LB/LBRollPanel';
import { TreasureGameProtocol } from './TreasureGameProtocol';
import { TreasureGameSence } from './TreasureGameSence';
import { TreasureItem } from './TreasureItem';
import { LBItem } from '../../Hall/script/Game/LB/LBItem';

const { ccclass, menu, property } = _decorator;

//import ScenceManager from 'HNScenceManager'
const arr_posX = [-246.6, -96.322, 60.399, 211.138, 363.99];
@ccclass('TreasureRollPanel')
@menu('Game/Treasure/RollPanel')
export class TreasureRollPanel extends LBRollPanel {
    @property(Node)
    public aniNode:Node = null;
    @property(Node)
    public itemLayer:Node = null;
    @property(Node)
    public endLayer:Node = null;
    @property(Node)
    public fraLayer:Node = null;
    @property(Node)
    public kuangClone:Node = null;
    @property([Label])
    public topLabel : Array<Label>= [];
    @property([Label])
    public rotLabel : Array<Label>= [];

    public nowShowValue =  [0,0,0,0,0]; 
    public destShowValue = [0,0,0,0,0]; 
    public endNode = []; 
    public endNodeJS:Array<Array<TreasureItem>> = []; 
    public kuangArrs :Array<Array<Node>>= []; 
    initOthers () {
        this.nowShowValue = [0,0,0,0,0]; 
        this.destShowValue = [0,0,0,0,0]; 
        this.endNode = []; 
        this.endNodeJS = []; 
        this.kuangArrs = []; 
        this.endLayer.removeAllChildren(); 
        this.fraLayer.removeAllChildren(); 
        for(let i = 0; i < this.MAX_ROW_NUM; ++i) { 
            this.endNode[i] = []; 
            this.endNodeJS[i] = [];  
            this.kuangArrs[i] = []; 
            for(let j = 0; j < this.MAX_COL_NUM; ++j) { 
                this.tempValue[i][j] = this.getRandomValue() 
                let item = instantiate(this.itemClone); 
                // item.x = arr_posX[j]; 
                // item.y = (1-i)*(this.sizec)+15; 
                item.position = v3(arr_posX[j] ,(1-i)*(this.sizec)+15)
                item.parent = this.endLayer; 
                item.active = false; 
                this.endNode[i][j] = item; 
                this.endNodeJS[i][j] = this.endNode[i][j].getComponent(TreasureItem)//getComponent(LBItem)
                this.endNodeJS[i][j].setValue(this.tempValue[i][j], this.getItemSpineData(this.tempValue[i][j]), this.isSpecialIcon(this.tempValue[i][j])); 
                let kuang = instantiate(this.kuangClone); 
                // kuang.x = arr_posX[j]; 
                // kuang.y = (1-i)*(this.sizec)+15; 
                kuang.position = v3(arr_posX[j] ,(1-i)*(this.sizec)+15)
                kuang.parent = this.fraLayer; 
                kuang.active = false; 
                this.kuangArrs[i][j] = kuang; 
            } 
        } 
    }

    forceStop () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let rollbg = this.rollBG[i]; 
            rollbg.active = true; 
            //rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg)
            //rollbg.y = 0; 
            rollbg.position = v3(rollbg.position.x,0)
        } 
    }

    isSpecialIcon (val: any) {
        return val == TreasureGameProtocol.FREE_ICON; 
    }

    getRandomValue () {
        let rand = Math.floor(Math.random()*100); 
        if(rand < 90) { 
            return rand % 11; 
        } 
        return rand % 6 + 12; 
    }

    getItemSpineData (id: any) {
        return this.itemSpines[id]; 
    }
    public jackpotItemCount = 0
    startRollActions () {
        this.itemLayer.active = true; 
        this.endLayer.active = true; 
        this.fraLayer.active = true; 
        this.jackpotItemCount = 0; 
        this.bGameEnd = false; 
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        this.resetItemCounts(); 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let rollbg = this.rollBG[i]; 
            rollbg.active = true; 
            //rollbg.y = 0; 
            rollbg.position = v3(rollbg.position.x,0)
            //rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg)
            for(let j = 4; j < 9; ++j) { 
                this.tempValue[i][j] = this.tempValue[i][j+12]; 
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.getItemSpineData(this.tempValue[i][j]), this.isSpecialIcon(this.tempValue[i][j])); 
            } 
            tween(rollbg) 
                .sequence( 
                    //tween().to(0.8, {y: -12*this.sizec}), 
                    tween().to(0.8, {position :v3(rollbg.position.x, -12*this.sizec)}), 

                   // tween().call(()=>{ rollbg.y = 0, this.resetRollingItemValue(i) }) 
                   tween().call(()=>{ rollbg.position =v3(rollbg.position.x ,0) , this.resetRollingItemValue(i) }) 
                ) 
                .repeatForever() 
                .start() 
        } 
        this._startRollTime = new Date().getTime(); 
    }
    public FreeCount = 0
    openPrizes (justEnd: any, bQuick: any) {
        if(this.bGameEnd == true) { 
            return; 
        } 
        let endTime = new Date().getTime(); 
        let leftTime = this._startRollTime - endTime + 300; 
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
       // this.node.stopAllActions(); 
       Tween.stopAllByTarget(this.node)
        this.bQuick = bQuick; 
        this.FreeCount = 0; 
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
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.getItemSpineData(this.tempValue[i][j]), this.isSpecialIcon(this.tempValue[i][j])); 
        } 
        this.rollBG[i].active = false; 
        for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
            this.endNodeJS[j][i].node.active = true; 
            this.kuangArrs[j][i].active = false; 
            this.endNodeJS[j][i].showBefore(this._rollResultData.m_kongming,this._rollResultData.m_ruyi,this._rollResultData.m_is_berserk); 
        } 
    }

    quickEnd (i: any) {
        if(i >= this.MAX_COL_NUM) { 
            return; 
        } 
        let rollbg = this.rollBG[i]; 
        //rollbg.stopAllActions(); 
        Tween.stopAllByTarget(rollbg)
        let yy = rollbg.position.y; 
        let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy/-this.sizec); 
        for(let j = destIdx-3; j >= destIdx-6; --j) { 
            this.tempValue[i][j] = this.tempValue[i][j-destIdx+6]; 
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.getItemSpineData(this.tempValue[i][j]), this.isSpecialIcon(this.tempValue[i][j])); 
        } 
        let destY = (this.maxRolItemlLen - destIdx+1) * -this.sizec; 
        let lastTime = (yy - destY + 50)/this.sizec/12; 
        tween(rollbg) 
            // .to(lastTime, {y: destY-50}) 
            // .to(0.1, {y: destY}, {easing: 'sineInOut'}) 
            // .call(()=>{ 
            //     this.setItemColInfo(i, destIdx); 
            //     rollbg.y = 0; 
            // }) 
             .to(lastTime, {position:v3(rollbg.position.x ,destY-50) }) 
            .to(0.1, {position:v3(rollbg.position.x ,destY)}, {easing: 'sineInOut'}) 
            .call(()=>{ 
                this.setItemColInfo(i, destIdx); 
                //rollbg.y = 0; 
                rollbg.position =v3(rollbg.position.x ,0)
            }) 
            .start() 
    }

    justEnd (i: any) {
        if(i >= this.MAX_COL_NUM) { 
            return; 
        } 
        let rollbg = this.rollBG[i]; 
       // rollbg.stopAllActions(); 
       Tween.stopAllByTarget(rollbg)
        let yy = rollbg.position.y; 
        let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy/-this.sizec); 
        for(let j = destIdx-3; j >= destIdx-6; --j) { 
            this.tempValue[i][j] = this.tempValue[i][j-destIdx+6]; 
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.getItemSpineData(this.tempValue[i][j]), this.isSpecialIcon(this.tempValue[i][j])); 
        } 
        let destY = (this.maxRolItemlLen - destIdx+1) * -this.sizec; 
        let lastTime = (yy - destY + 50)/this.sizec/12*0.5; 
        tween(rollbg) 
           // .to(lastTime, {y: destY-50}) 
           .to(lastTime, {position:v3(rollbg.position.x,destY-50) }) 
            .call(()=>{ 
                this.hotRolls(i+1); 
            }) 
           // .to(0.1, {y: destY}, {easing: 'sineInOut'}) 
           .to(0.1, {position:v3(rollbg.position.x,destY) }, {easing: 'sineInOut'}) 
            .call(()=>{ 
                this.setItemColInfo(i, destIdx); 
                //rollbg.y = 0; 
                rollbg.position = v3(rollbg.position.x,0)
            }) 
            .start() 
    }

    hotRolls (i: any) {
        if(i >= this.MAX_COL_NUM) { 
            this.delayShowPrizes(600); 
            return; 
        } 
        this.playLPEffect("hotroll"); 
        let rollbg = this.rollBG[i]; 
       // rollbg.stopAllActions(); 
       Tween.stopAllByTarget(rollbg)
        this.aniNode.active = true; 
       // this.aniNode.x = arr_posX[i]; 
       this.aniNode.position = v3(arr_posX[i],this.aniNode.position.y)
        let yy = rollbg.position.y; 
        let lessY = yy + 12*this.sizec; 
        let lastTime = lessY/this.sizec/12*0.3; 
        tween(rollbg) 
            //.to(lastTime, {y: -12*this.sizec}) 
            .to(lastTime, {position:v3(rollbg.position.x,-12*this.sizec)}) 
            .sequence( 
                //tween().call(()=>{ rollbg.y = 0, this.resetRollingItemValue(i) }), 
                tween().call(()=>{ rollbg.position = v3(rollbg.position.x,0) , this.resetRollingItemValue(i) }), 
               // tween().to(0.5, {y: -12*this.sizec}) 
               tween().to(0.5, { position :v3(rollbg.position.x,-12*this.sizec) }) 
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
        if(i > 4) { 
            this.delayShowPrizes(600); 
            return; 
        } 
        let rollbg = this.rollBG[i]; 
        //rollbg.stopAllActions(); 
        Tween.stopAllByTarget(rollbg)
        let yy = rollbg.position.y; 
        let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy/-this.sizec); 
        for(let j = destIdx-3; j >= destIdx-6; --j) { 
            this.tempValue[i][j] = this.tempValue[i][j-destIdx+6]; 
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.getItemSpineData(this.tempValue[i][j]), this.isSpecialIcon(this.tempValue[i][j])); 
        } 
        let destY = (this.maxRolItemlLen - destIdx+1) * -this.sizec; 
        let lastTime = (yy - destY + 50)/this.sizec/12/2; 
        if(this.bQuick) { 
            tween(rollbg) 
                .call(()=>{ 
                    this.rollEnds(i+1); 
                }) 
                //.to(lastTime, {y: destY-50}) 
                .to(lastTime, {position:v3(rollbg.position.x,destY-50) }) 
                ///.to(0.1, {y: destY}, {easing: 'sineInOut'}) 
                .to(0.1, {position:v3(rollbg.position.x,destY)}, {easing: 'sineInOut'}) 
                .call(()=>{ 
                    this.setItemColInfo(i, destIdx); 
                    //rollbg.y = 0; 
                    rollbg.position = v3(rollbg.position.x,0)
                }) 
                .start() 
            return; 
        } 
        tween(rollbg) 
            //.to(lastTime, {y: destY-50}) 
            .to(lastTime, {position:v3(rollbg.position.x,destY-50) }) 
            .call(()=>{ 
                this.rollEnds(i+1); 
                this.playEffect("rollend"); 
            }) 
            //.to(0.03, {y: destY}, {easing: 'sineInOut'}) 
            .to(0.03, {position:v3(rollbg.position.x,destY)}, {easing: 'sineInOut'}) 
            .call(()=>{ 
                this.setItemColInfo(i, destIdx); 
               // rollbg.y = 0; 
               rollbg.position = v3(rollbg.position.x,0)
            }) 
            .start() 
    }

    delayShowPrizes (delayTime: any) {
        tween(this.node) 
            .delay(delayTime/1000) 
            .call(()=>{ 
            }) 
            .delay(0.3) 
            .call(()=>{ 
                this.bGameEnd = true; 
                    //ScenceManager.Instance().getGameComponent().showGameWinScore(); 
                    this.node.parent.getComponent(TreasureGameSence).showGameWinScore()
                this.showPrizes(); 
            }) 
            .delay(0.3) 
            .call(()=>{ 
               // ScenceManager.Instance().getGameComponent().showGameEnd(); 
                this.node.parent.getComponent(TreasureGameSence).showGameEnd()
            }) 
            .start() 
    }

    beforeShowPrize () {
        this.endLayer.active = true; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.endNodeJS[j][i].node.active = true; 
                this.kuangArrs[j][i].active = false; 
                this.endNodeJS[j][i].showBefore(this._rollResultData.m_kongming,this._rollResultData.m_ruyi,this._rollResultData.m_is_berserk); 
            } 
        } 
        this.fraLayer.active = true; 
        this.itemLayer.active = false; 
    }

    showPrizes () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.kuangArrs[j][i].active = this.endNodeJS[j][i].getCount() > 0; 
                this.endNodeJS[j][i].showLightAniNoScale(this._rollResultData.m_kongming,this._rollResultData.m_deposit_lotttery>0,this._rollResultData.m_is_berserk); 
            } 
        } 
        tween(this.node) 
            .delay(1) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.2) 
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
        let lineID = this._lineID[iIndex]; 
        let lineArr = this.linesArr[lineID]; 
        let count = this._lineSize[iIndex]; 
        let hWild = false; 
        for(let k = 0; k < count; ++k) { 
            let idx = lineArr[k]; 
            let i = idx % 10; 
            let j = Math.floor(idx/10); 
            this.kuangArrs[j][i].active = true; 
            this.endNodeJS[j][i].showLightAni(); 
            if(this.endNodeJS[j][i]._value == TreasureGameProtocol.WILD_ICON) { 
                hWild = true; 
            } 
        } 
        if(hWild) { 
            //this.playEffect("wild"); //临时注释 没有这个音效会报错
        } 
        tween(this.node) 
            .delay(1.3) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                this.showLines(iIndex+1); 
            }) 
            .start(); 
    }
    public bonusIcons = []
    setItemDatas (itemData: any) {
        this.bonusIcons = []; 
        for(let i = 0; i < TreasureGameProtocol.MAX_COL_NUM; ++i) { 
            for(let j = 0;j < TreasureGameProtocol.MAX_ROW_NUM; ++j) { 
                if(itemData[j][i] == TreasureGameProtocol.BONUS_ICON) { 
                    itemData[j][i] = TreasureGameProtocol.NORMAL_ITEM_COUNT + Math.floor(Math.random()*100) % TreasureGameProtocol.SPECIAL_ITEM_COUNT; 
                    this.bonusIcons.push(itemData[j][i]); 
                } 
            } 
        } 
        //this._super(itemData)
        super.setItemDatas(itemData); 
    }

    resetItemCounts () {
        for(let i = 0; i < TreasureGameProtocol.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.maxRolItemlLen; ++j) { 
                this.elementJS[i][j].resetCount(); 
            } 
            this.rollBG[i].active = true; 
            for(let k = 0; k < TreasureGameProtocol.MAX_ROW_NUM; ++k) { 
                this.endNodeJS[k][i].node.active = false; 
                this.kuangArrs[k][i].active = false; 
            } 
        } 
    }

    resetItemsShow () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.kuangArrs[j][i].active = false; 
                this.endNodeJS[j][i].resetShow(); 
            } 
        } 
    }

    doOthersWithResultData () {
        let data = this._rollResultData.m_desk_data; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.endNodeJS[j][i].setValue(data[j][i], this.getItemSpineData(data[j][i]), this.isSpecialIcon(data[j][i])); 
                this.endNodeJS[j][i].setCount(this.elementJS[i][j+17].getCount()); 
                if(data[j][i] == TreasureGameProtocol.NORMAL_ITEM_COUNT-1) { 
                    this.jackpotItemCount++; 
                } 
            } 
        } 
    }

    setJackpotValue (data: any) {
        this.nowShowValue = []; 
        for(let i = 0; i < TreasureGameProtocol.MAX_BET_LEVEL; ++i) { 
            this.nowShowValue[i] = data[i]*0.9; 
        } 
        this.updateJackpotValue(data); 
    }

    updateJackpotValue (data: any) {
        this.destShowValue = data; 
        this.refreshValueShow(); 
    }

    refreshValueShow () {
        for(let i = 0; i < TreasureGameProtocol.MAX_BET_LEVEL; ++i) { 
            if(this.nowShowValue[i] >= this.destShowValue[i]) { 
                this.nowShowValue[i] = this.destShowValue[i]*0.9; 
                if(this.nowShowValue[i] < 0) { 
                    this.nowShowValue[i] = 0; 
                } 
            } 
            //let str = (this.nowShowValue[i]/100).toFixed(2); 
            let str = (this.nowShowValue[i]).toFixed(2); 
            this.topLabel[i].string = str; 
            this.rotLabel[i].string = str; 
        } 
    }

    update (dt: any) {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let yy = this.rollBG[i].position.y; 
            for(let j = 0; j < this.maxRolItemlLen; ++j) { 
                let dy = this.elementNode[i][j].position.y + yy; 
                this.elementNode[i][j].active = (dy > -2*this.sizec) && (dy < 2*this.sizec); 
            } 
        } 
        for(let i = 0; i < TreasureGameProtocol.MAX_BET_LEVEL; ++i) { 
            if(this.nowShowValue[i] < this.destShowValue[i]) { 
                this.nowShowValue[i] += (i+1)/4; 
            } 
        } 
        this.refreshValueShow(); 
    }
}


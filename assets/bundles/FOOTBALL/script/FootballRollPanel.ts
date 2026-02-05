import { _decorator, instantiate, log, Node, tween, Tween, UITransform, v3 } from 'cc';
import { LBRollPanel } from '../../Hall/script/Game/LB/LBRollPanel';
import { FootballGameProtocol } from './FootballGameProtocol';
import { FootballItem } from './FootballItem';
import SceneManager from '../../../Script/Model/SceneManager';
const { ccclass, menu, property } = _decorator;

const arr_posX = [-393, -195, -1, 192, 392];
@ccclass('FootballRollPanel')
@menu('Game/Football/RollPanel')
export class FootballRollPanel extends LBRollPanel {
    @property(Node)
    public aniNode: Node = null;
    @property(Node)
    public itemLayer: Node = null;
    @property(Node)
    public endLayer: Node = null;
    @property(Node)
    public fraLayer: Node = null;
    @property(Node)
    public kuangClone: Node = null;

    public bSpecial = false;
    public endNode: Array<Array<Node>> = [];
    public endNodeJS: Array<Array<FootballItem>> = []
    public kuangArrs: Array<Array<Node>> = [];
    public rollEnding = false;
   public linesArr = [];
    initOthers() {
       
        this.bSpecial = false;
        this.endNode = [];
        this.endNodeJS = [];
        this.kuangArrs = [];
        this.endLayer.removeAllChildren();
        this.fraLayer.removeAllChildren();
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            this.endNode[i] = [];
            this.endNodeJS[i] = [];
            this.kuangArrs[i] = [];
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.tempValue[i][j] = this.getRandomValue()
                let item = instantiate(this.itemClone);
                // item.x = arr_posX[j];
                // item.y = (1 - i) * (this.sizec);
                item.position = v3(arr_posX[j], (1 - i) * (this.sizec))
                item.parent = this.endLayer;
                item.active = false;
                // item.zIndex = 100 - i;
                item.setSiblingIndex(100 - i)
                this.endNode[i][j] = item;
                this.endNodeJS[i][j] = this.endNode[i][j].getComponent(FootballItem);
                this.endNodeJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
                let kuang = instantiate(this.kuangClone);
                // kuang.x = arr_posX[j];
                // kuang.y = (1 - i) * (this.sizec);
                kuang.position = v3(arr_posX[j], (1 - i) * (this.sizec))
                kuang.parent = this.fraLayer;
                kuang.active = false;
                this.kuangArrs[i][j] = kuang;
            }
        }
        this.endLayer.active = false;
        this.fraLayer.active = false;
        this.rollEnding = false;
    }
    start(): void {
        this.linesArr = [
            [10, 11, 12, 13, 14],	//0 
            [0, 1, 2, 3, 4],		//1 
            [20, 21, 22, 23, 24],	//2 
            [0, 11, 22, 13, 4],		//3 
            [20, 11, 2, 13, 24],	//4 
            [10, 1, 2, 3, 14],		//5 
            [10, 21, 22, 23, 14],	//6 
            [0, 1, 12, 23, 24],		//7 
            [20, 21, 12, 3, 4],		//8 
            [10, 21, 12, 3, 14],	//9 
            [10, 1, 12, 23, 14],	//10 
            [0, 11, 12, 13, 4],		//11 
            [20, 11, 12, 13, 24],	//12 
            [0, 11, 2, 13, 4],		//13 
            [20, 11, 22, 13, 24],	//14 
            [10, 11, 2, 13, 14],	//15 
            [10, 11, 22, 13, 14],	//16 
            [0, 1, 22, 3, 4],		//17 
            [20, 21, 2, 23, 24],	//18 
            [0, 21, 22, 23, 4],		//19 
            [20, 1, 2, 3, 24],		//20 
            [10, 21, 2, 23, 14],	//21 
            [10, 1, 22, 3, 14],		//22 
            [0, 21, 2, 23, 4],		//23 
            [20, 1, 22, 3, 24],		//24 
            [0, 21, 12, 3, 24],		//25 
            [20, 1, 12, 23, 4],		//26 
            [10, 1, 22, 13, 24],	//27 
            [0, 21, 12, 23, 4],		//28 
            [20, 11, 2, 3, 14],		//29 
            [0, 11, 22, 23, 14],	//30 
            [10, 1, 12, 3, 14],		//31 
            [10, 21, 12, 23, 14],	//32 
            [0, 11, 2, 13, 24],		//33 
            [20, 11, 22, 3, 4],		//34 
            [20, 1, 2, 13, 24],		//35 
            [10, 21, 22, 3, 4],		//36 
            [0, 1, 12, 13, 24],		//37 
            [20, 21, 2, 13, 4],		//38 
            [0, 1, 22, 23, 24],		//39 
            [20, 21, 2, 3, 4],		//40 
            [10, 21, 2, 13, 24],	//41 
            [10, 1, 22, 13, 4],		//42 
            [0, 11, 22, 13, 14],	//43 
            [20, 11, 2, 23, 14],	//44 
            [10, 21, 12, 3, 4],		//45 
            [10, 1, 12, 23, 24],	//46 
            [20, 21, 12, 23, 24],	//47 
            [0, 1, 12, 3, 4],		//48 
            [20, 11, 22, 3, 14]		//49 
        ];	//0--50 
    }
    forceStop() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let rollbg = this.rollBG[i];
            rollbg.active = true;
            // rollbg.stopAllActions();
            // rollbg.y = 0;
            Tween.stopAllByTarget(rollbg)
            rollbg.position = v3(rollbg.position.x, 0)
        }
    }

    isSpecialIcon(val: any) {
        return val == FootballGameProtocol.FREE_ICON;
    }

    getRandomValue() {
        let rand = Math.floor(Math.random() * 100);
        if (rand < 90) {
            return rand % 9;
        }
        return rand % 3 + 9;
    }

    getItemSpineData (id: any) {
        return this.itemSpines[id]; 
    }

    public quickEnding = false;
    public _endPosY = []
    startRollActions() {
        this.itemLayer.active = true;
        this.endLayer.active = false;
        this.fraLayer.active = false;
        this.quickEnding = false;
        this.bQuick = false;
        this._endPosY = [null, null, null, null, null];
        this.bGameEnd = false;
        //super.startRollActions();

       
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

    public FreeCount = 0;
    openPrizes(justEnd: any, bQuick: any) {
        if (this.bGameEnd == true) {
            return;
        }
        this.rollEnding = true;
        let endTime = new Date().getTime();
        let leftTime = this._startRollTime - endTime + 300;//2000
        this.delayTime = 0.2;
        let showSkip = 0;
        if (leftTime > 500) {
            showSkip = 500;
        }
        if (leftTime < 0 || justEnd) {
            leftTime = 0;
            showSkip = 0;
        }
        if (justEnd) {
            this.delayTime = 0;
        }
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.bQuick = bQuick;
        this.FreeCount = 0;
        tween(this.node)
            .delay(showSkip / 1000)
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().changeSkipBtnState(true);
            })
            .delay((leftTime - showSkip) / 1000)
            .call(() => {
                this.rollEnds(0);
            })
            .start()
    }

    quickOpenPrizes() {
        this.quickEnding = true;
        let maxTime = 0;
        for (let i = 0; i < this.rollBG.length; ++i) {
            let rollbg = this.rollBG[i];
            // rollbg.stopAllActions();
            Tween.stopAllByTarget(rollbg)
            let yy = rollbg.position.y;
            if (yy >= 0) { continue; }
            let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy / -this.sizec);
            log(`[quickOpenPrizes] ${i} +  ${destIdx}  + ${this._endPosY[i]}`)
            let destY = this._endPosY[i]//(this.maxRolItemlLen - destIdx+1) * -this.sizec; 
            if (this._endPosY[i] == null) {
                destY = (this.maxRolItemlLen - destIdx + 1) * -this.sizec;
                for (let j = destIdx - 3; j >= destIdx - 6; --j) {
                    this.tempValue[i][j] = this.tempValue[i][j - destIdx + 6];
                    this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
                }
            } else {
                destIdx = this.maxRolItemlLen + 1 - Math.floor(destY / -this.sizec);
            }
            let lastTime = (yy - destY + 50) / this.sizec / 12 * 0.5;
            maxTime = lastTime > maxTime ? lastTime : maxTime;
            tween(rollbg)
                // .to(lastTime, { y: destY - 50 })
                .to(lastTime, { position: v3(rollbg.position.x, destY - 50) })
                // .to(0.1, { y: destY }, { easing: 'sineInOut' })
                .to(.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
                .call(() => {
                    this.setQuickItemColInfo(i, destIdx);
                    // rollbg.y = 0;
                    rollbg.position = v3(rollbg.position.x, 0)
                })
                .start()
        }
        tween(this.node)
            .delay(maxTime)
            .call(() => {
                this.playEffect("line");
            })
            .delay(0.4)
            .call(() => {
                this.rollEnding = false;
                this.delayShowPrizes(0);
            })
            .start()
    }

    setQuickItemColInfo(i: any, dIdx: any) {
        for (let j = this.maxRolItemlLen - 4; j < this.maxRolItemlLen - 1; ++j) {
            this.elementNode[i][j - this.maxRolItemlLen + dIdx - 1].active = true;
            this.elementNode[i][j].active = true;
            this.tempValue[i][j] = this.tempValue[i][j - this.maxRolItemlLen + dIdx - 1];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
        }
    }

    setItemColInfo(i: any, dIdx: any) {
        let bHasFree = false;
        for (let j = this.maxRolItemlLen - 5; j < this.maxRolItemlLen; ++j) {
            this.elementNode[i][j - this.maxRolItemlLen + dIdx - 1].active = true;
            this.elementNode[i][j].active = true;
            this.tempValue[i][j] = this.tempValue[i][j - this.maxRolItemlLen + dIdx - 1];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
            if (j > this.maxRolItemlLen - 5 && j < this.maxRolItemlLen - 1) {
                if (this.tempValue[i][j] == FootballGameProtocol.FREE_ICON) {
                    bHasFree = true;
                }
            }
        }
    }

    quickEnd(i: any) {
        if (i >= this.MAX_COL_NUM) {
            return;
        }
        let rollbg = this.rollBG[i];
        // rollbg.stopAllActions();
        Tween.stopAllByTarget(rollbg)
        let yy = rollbg.position.y;
        let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy / -this.sizec);
        for (let j = destIdx - 3; j >= destIdx - 6; --j) {
            this.tempValue[i][j] = this.tempValue[i][j - destIdx + 6];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
        }
        let destY = (this.maxRolItemlLen - destIdx + 1) * -this.sizec;
        let lastTime = (yy - destY + 50) / this.sizec / 12;
        tween(rollbg)
            .to(lastTime, { position: v3(rollbg.position.x, destY - 50) })
            .to(0.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
            .call(() => {
                this.setItemColInfo(i, destIdx);
                rollbg.position = v3(rollbg.position.x, 0)
            })
            .start()
    }

    justEnd(i: any) {
        if (i >= this.MAX_COL_NUM) {
            return;
        }
        let rollbg = this.rollBG[i];
        // rollbg.stopAllActions();
        Tween.stopAllByTarget(rollbg)
        let yy = rollbg.position.y;
        let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy / -this.sizec);
        for (let j = destIdx - 3; j >= destIdx - 6; --j) {
            this.tempValue[i][j] = this.tempValue[i][j - destIdx + 6];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
        }
        let destY = (this.maxRolItemlLen - destIdx + 1) * -this.sizec;
        let lastTime = (yy - destY + 50) / this.sizec / 12 * 0.5;
        tween(rollbg)
            .to(lastTime, { position: v3(rollbg.position.x, destY - 50) })
            .call(() => {
                this.hotRolls(i + 1);
            })
            .to(0.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
            .call(() => {
                this.setItemColInfo(i, destIdx);
                // rollbg.y = 0;
                rollbg.position = v3(rollbg.position.x, 0)
            })
            .start()
    }

    hotRolls(i: any) {
        if (i >= this.MAX_COL_NUM) {
            this.delayShowPrizes(600);
            return;
        }
        this.playLPEffect("hotroll");
        let rollbg = this.rollBG[i];
        // rollbg.stopAllActions();
        Tween.stopAllByTarget(rollbg)
        this.aniNode.active = true;
        // this.aniNode.x = arr_posX[i];
        this.aniNode.position = v3(arr_posX[i], this.aniNode.position.y)
        let yy = rollbg.position.y;
        let lessY = yy + 12 * this.sizec;
        let lastTime = lessY / this.sizec / 12 * 0.3;
        tween(rollbg)
            .to(lastTime, { position: v3(rollbg.position.x, -12 * this.sizec) })
            .sequence(
                tween().call(() => { rollbg.position = v3(rollbg.position.x, 0), this.resetRollingItemValue(i) }),
                tween().to(0.5, { position: v3(rollbg.position.x, -12 * this.sizec) })
            )
            .repeatForever()
            .start()
        tween(this.node)
            .delay(2)
            .call(() => {
                this.aniNode.active = false;
                this.justEnd(i);
            })
            .start()
    }

    rollEnds(i: any) {
        if (i == 0) {
            SceneManager.getInstance().currGameSceneScript.getGameComponent().onGameEnd();
        }
        if (this.quickEnding) { return; }
        if (i > 4) {
            this.rollEnding = false;
            this.delayShowPrizes(600);
            return;
        }
        let rollbg = this.rollBG[i];
        // rollbg.stopAllActions();
        Tween.stopAllByTarget(rollbg)
        let yy = rollbg.position.y;
        let destIdx = this.maxRolItemlLen - 3 - Math.floor(yy / -this.sizec);
        for (let j = destIdx - 3; j >= destIdx - 6; --j) {
            this.tempValue[i][j] = this.tempValue[i][j - destIdx + 6];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
        }
        let destY = (this.maxRolItemlLen - destIdx + 1) * -this.sizec;
        this._endPosY[i] = destY;
        let lastTime = (yy - destY + 50) / this.sizec / 12;
        if (this.bQuick) {
            tween(rollbg)
                .call(() => {
                    this.rollEnds(i + 1);
                })
                .to(lastTime / 2, { position: v3(rollbg.position.x, destY - 50) })
                .to(0.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
                .call(() => {
                    this.setItemColInfo(i, destIdx);
                    rollbg.position = v3(rollbg.position.x, 0);
                })
                .start()
            return;
        }
        tween(rollbg)
            .to(lastTime, { position: v3(rollbg.position.x, destY - 50) })
            .call(() => {
                this.rollEnds(i + 1);
                this.playEffect("line");
            })
            .to(0.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
            .call(() => {
                this.setItemColInfo(i, destIdx);
                // rollbg.y = 0;
                rollbg.position = v3(rollbg.position.x, 0)
            })
            .start()
    }

    delayShowPrizes(delayTime: any) {
        let ddt = 0;
        if (this.bSpecial) {
            ddt = 2.3;
        }
        SceneManager.getInstance().currGameSceneScript.getGameComponent().changeSkipBtnState(false);
        tween(this.node)
            .delay(delayTime / 1000)
            .call(() => {
                this.beforeShowPrize();
            })
            .delay(0.3)
            .call(() => {
                if (this.bSpecial)
                    this.showGoldShoes();
            })
            .delay(ddt)
            .call(() => {
                this.bGameEnd = true;
                SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameWinScore();
                this.showPrizes();
            })
            .delay(0.3)
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameEnd();
            })
            .start()
    }

    beforeShowPrize() {
        this.endLayer.active = true;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].node.active = true;
                this.kuangArrs[j][i].active = false;
            }
        }
        this.fraLayer.active = true;
        this.itemLayer.active = false;
    }

    showGoldShoes() {
        this.playEffect("zuqiuend");
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            if (this.SPECIAL_ICON == this.endNodeJS[0][i]._value) {
                log("金秋蟹:" + i)
                this.endNodeJS[0][i].showGoldShoesAni();
                tween(this.endNodeJS[0][i].node)
                    .delay(1.6)
                    .call(() => {
                        this.endNodeJS[1][i].setValue(this.SPECIAL_ICON, this.itemSpines[this.SPECIAL_ICON], this.isSpecialIcon(this.SPECIAL_ICON));
                    })
                    .delay(0.3)
                    .call(() => {
                        this.endNodeJS[2][i].setValue(this.SPECIAL_ICON, this.itemSpines[this.SPECIAL_ICON], this.isSpecialIcon(this.SPECIAL_ICON));
                    })
                    .start()
            }
        }
    }

    showPrizes() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.kuangArrs[j][i].active = this.endNodeJS[j][i].getCount() > 0;
                this.endNodeJS[j][i].showLightAniNoScale();
            }
        }
        tween(this.node)
            .delay(1)
            .call(() => {
                this.resetItemsShow();
            })
            .delay(0.2)
            .call(() => {
                this.showLines(0);
            })
            .start();
    }

    showLines(iIndex: any) {
        if (iIndex >= this._lineCount) {
            this.showPrizes();
            return;
        }
        let lineID = this._lineID[iIndex];
        let lineArr = this.linesArr[lineID];
        let count = this._lineSize[iIndex];
        let hWild = false;
        for (let k = 0; k < count; ++k) {
            let idx = lineArr[k];
            let i = idx % 10;
            let j = Math.floor(idx / 10);
            this.kuangArrs[j][i].active = true;
            this.endNodeJS[j][i].showLightAni();
            if (this.endNodeJS[j][i]._value == FootballGameProtocol.WILD_ICON) {
                hWild = true;
            }
        }
        // if (hWild) { 
        //     this.playEffect("wild");
        // }
        tween(this.node)
            .delay(0.8)
            .call(() => {
                this.resetItemsShow();
            })
            .delay(0.1)
            .call(() => {
                this.showLines(iIndex + 1);
            })
            .start();
    }

    resetItemsShow() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.kuangArrs[j][i].active = false 
                this.endNodeJS[j][i].showNormal();
            }
        }
    }

    doOthersWithResultData() {
        this.bSpecial = this._rollResultData.m_is_berserk;
        let data = this._rollResultData.m_desk_data;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].setValue(data[j][i], this.itemSpines[data[j][i]], this.isSpecialIcon(data[j][i]));
                this.endNodeJS[j][i].setCount(this.elementJS[i][j + 17].getCount());
            }
        }
    }

}

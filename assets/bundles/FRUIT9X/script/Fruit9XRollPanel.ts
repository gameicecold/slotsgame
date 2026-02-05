import { _decorator, instantiate, Node, sp, tween, Tween, v3 } from 'cc';
import { LBRollPanel } from '../../Hall/script/Game/LB/LBRollPanel';
import { Fruit9XGameProtocol } from './Fruit9XGameProtocol';
import { Fruit9XItem } from './Fruit9XItem';
import { Fruit9XGameSence } from './Fruit9XGameSence';
const { ccclass, menu, property } = _decorator;

// import ScenceManager from 'HNScenceManager'
const arr_posX = [-392, -198, 2, 199, 396];
@ccclass('Fruit9XRollPanel')
@menu('Game/Fruit9X/RollPanel')
export class Fruit9XRollPanel extends LBRollPanel {
    @property(Node)
    public aniNode: Node = null;
    @property(Node)
    public itemLayer: Node = null;
    @property(Node)
    public endLayer: Node = null;
    @property(Node)
    public kuangClone: Node = null;
    @property(Node)
    public startAni: Node = null;
    @property([Node])
    public lineTips: Array<Node> = [];
    @property([Node])
    public leftNum: Array<Node> = [];
    @property([Node])
    public rightNum: Array<Node> = [];

    public endNode: Array<Array<Node>> = []
    public endNodeJS: Array<Array<Fruit9XItem>> = []
    initOthers() {
        this.linesArr = [[10, 11, 12, 13, 14], [0, 1, 2, 3, 4], [20, 21, 22, 23, 24], [0, 11, 22, 13, 4], [20, 11, 2, 13, 24], [10, 1, 2, 3, 14], [10, 21, 22, 23, 14], [0, 1, 12, 23, 24], [20, 21, 12, 3, 4],
        [14, 13, 12, 11, 10], [4, 3, 2, 1, 0], [24, 23, 22, 21, 20], [4, 13, 22, 11, 0], [24, 13, 2, 11, 20], [14, 3, 2, 1, 10], [14, 23, 22, 21, 10], [24, 23, 12, 1, 0], [4, 3, 12, 21, 20]];
        this.endNode = [];
        this.endNodeJS = [];
        this.endLayer.removeAllChildren();
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            this.endNode[i] = [];
            this.endNodeJS[i] = [];
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.tempValue[i][j] = this.getRandomValue()
                let item = instantiate(this.itemClone);
                // item.x = arr_posX[j];
                // item.y = (1 - i) * (this.sizec);
                item.position = v3(arr_posX[j], (1 - i) * (this.sizec))
                item.parent = this.endLayer;
                item.active = false;
                this.endNode[i][j] = item;
                this.endNodeJS[i][j] = this.endNode[i][j].getComponent(Fruit9XItem);
                this.endNodeJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
            }
        }
        this.endLayer.active = false;
    }

    forceStop() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let rollbg = this.rollBG[i];
            rollbg.active = true;
            Tween.stopAllByTarget(rollbg)
            // rollbg.stopAllActions();
            rollbg.position = v3(rollbg.position.x, 0)
            // rollbg.y = 0;
        }
    }

    isSpecialIcon(val: any) {
        return val == Fruit9XGameProtocol.FREE_ICON;
    }

    getRandomValue() {
        let rand = Math.floor(Math.random() * 100);
        if (rand < 90) {
            return rand % 9;
        }
        return rand % 3 + 9;
        // return Math.floor(Math.random()*100)%13; 
    }

    startRollActions() {
        this.itemLayer.active = true;
        this.endLayer.active = false;
        this.startAni.active = true;
        this.playEffect("roll");
        let ani = this.startAni.getComponent(sp.Skeleton);
        ani.clearTracks();
        ani.setAnimation(0, "a2", false);
        this.hideAllLines();
        super.startRollActions();
    }

    public FreeCount = 0;
    openPrizes(justEnd: any, bQuick: any) {
        if (this.bGameEnd == true) {
            return;
        }
        let endTime = new Date().getTime();
        let leftTime = this._startRollTime - endTime + 1000;
        this.delayTime = 0.2;
        if (bQuick) {
            leftTime -= 500;
        }
        if (leftTime < 0 || justEnd) {
            leftTime = 0;
        }
        if (justEnd) {
            this.delayTime = 0;
        }
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.bQuick = bQuick;
        this.FreeCount = 0;
        tween(this.node)
            .delay(leftTime / 1000)
            .call(() => {
                this.rollEnds(0);
            })
            .start()
    }

    setItemColInfo(i: any, dIdx: any) {
        let bHasFree = false;
        for (let j = this.maxRolItemlLen - 5; j < this.maxRolItemlLen; ++j) {
            this.elementNode[i][j - this.maxRolItemlLen + dIdx - 1].active = true;
            this.elementNode[i][j].active = true;
            this.tempValue[i][j] = this.tempValue[i][j - this.maxRolItemlLen + dIdx - 1];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
            if (j > this.maxRolItemlLen - 5 && j < this.maxRolItemlLen - 1) {
                if (this.tempValue[i][j] == Fruit9XGameProtocol.FREE_ICON) {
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
            // .to(lastTime, { y: destY - 50 })
            .to(lastTime, { position: v3(rollbg.position.x, destY - 50) })
            .to(0.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
            .call(() => {
                this.setItemColInfo(i, destIdx);
                // rollbg.y = 0;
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
            // .to(lastTime, { y: destY - 50 })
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
            // .to(lastTime, { y: -12 * this.sizec })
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
            // ScenceManager.Instance().getGameComponent().onGameEnd();
            this.node.parent.getComponent(Fruit9XGameSence).onGameEnd()
        }
        if (i > 4) {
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
        let lastTime = (yy - destY + 50) / this.sizec / 12;
        if (this.bQuick) {
            tween(rollbg)
                .call(() => {
                    this.rollEnds(i + 1);
                })
                .to(lastTime, { position: v3(rollbg.position.x, destY - 50) })
                .to(0.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
                .call(() => {
                    this.setItemColInfo(i, destIdx);
                    // rollbg.y = 0;
                    rollbg.position = v3(rollbg.position.x, 0)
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
        tween(this.node)
            .delay(delayTime / 1000)
            .call(() => {
                this.beforeShowPrize();
            })
            .delay(0.3)
            .call(() => {
                this.bGameEnd = true;
                // ScenceManager.Instance().getGameComponent().showGameWinScore();
                this.node.parent.getComponent(Fruit9XGameSence).showGameWinScore()
                this.showPrizes();
            })
            .delay(0.3)
            .call(() => {
                // ScenceManager.Instance().getGameComponent().showGameEnd();
                this.node.parent.getComponent(Fruit9XGameSence).showGameEnd()
            })
            .start()
    }

    beforeShowPrize() {
        this.endLayer.active = true;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].node.active = true;
            }
        }
        this.itemLayer.active = false;
    }

    showPrizes() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].showLightAniNoScale();
                if (this._hasSpecial) {
                    this.endNodeJS[j][i].showSpecialAni();
                }
            }
        }
        for (let i = 0; i < this._lineCount; ++i) {
            this.lineTips[this._lineID[i] % 9].active = true;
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
        let tID = lineID % 9;
        let lineArr = this.linesArr[lineID];
        let count = this._lineSize[iIndex];
        this.lineTips[tID].active = true;
        let num = this.leftNum[tID];
        // num.stopAllActions();
        Tween.stopAllByTarget(num)
        tween(num)
            .to(0.4, { scale: v3(1.2, 1.2, 1.2) })
            .to(0.4, { scale: v3(1, 1, 1) })
            .start()
        let num2 = this.rightNum[tID];
        // num2.stopAllActions();
        Tween.stopAllByTarget(num2)
        tween(num2)
            .to(0.4, { scale: v3(1.2, 1.2, 1.2) })
            .to(0.4, { scale: v3(1, 1, 1) })
            .start()
        let hWild = false;
        for (let k = 0; k < count; ++k) {
            let idx = lineArr[k];
            let i = idx % 10;
            let j = Math.floor(idx / 10);
            this.endNodeJS[j][i].showLightAni();
            if (this.endNodeJS[j][i]._value == Fruit9XGameProtocol.WILD_ICON) {
                hWild = true;
            }
        }
        if (hWild) {
            this.playEffect("wild");
        }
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

    hideAllLines() {
        for (let i = 0; i < this.lineTips.length; ++i) {
            this.lineTips[i].active = false;
            // this.leftNum[i].stopAllActions();
            // this.rightNum[i].stopAllActions();
            Tween.stopAllByTarget(this.leftNum[i])
            Tween.stopAllByTarget(this.rightNum[i])

            this.leftNum[i].scale = v3(1, 1, 1);
            this.rightNum[i].scale = v3(1, 1, 1);
        }
    }

    resetItemsShow() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].showNormal();
            }
        }
        this.hideAllLines();
    }

    doOthersWithResultData() {
        let data = this._rollResultData.m_desk_data;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].setValue(data[j][i], this.itemSpines[data[j][i]], this.isSpecialIcon(data[j][i]));
                this.endNodeJS[j][i].setCount(this.elementJS[i][j + 17].getCount());
            }
        }
    }

}
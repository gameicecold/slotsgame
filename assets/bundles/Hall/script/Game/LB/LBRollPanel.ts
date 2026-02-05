import { _decorator, Component, instantiate, log, Node, Prefab, sp, tween, Tween, v3 } from 'cc';
import { LBItem } from './LBItem';
import { LBGameBase } from './LBGameBase';
const { ccclass, property } = _decorator;

@ccclass('LBRollPanel')
export class LBRollPanel extends Component {
    @property([Node])
    public rollBG: Array<Node> = [];
    @property(Prefab)
    public itemClone: Prefab = null;
    @property([sp.SkeletonData])
    public itemSpines: Array<sp.SkeletonData> = [];
    @property
    public LG_PATH_SC = '';
    @property
    public LP_PATH_SC = 'LB-Public/';
    @property
    public bGameEnd = false;
    @property
    public maxRolItemlLen = 21;
    @property
    public MAX_COL_NUM = 5;
    @property
    public MAX_ROW_NUM = 3;
    @property
    public SPECIAL_ICON = 12;
    @property
    public sizec = 150;

    public linesArr = [];
    public _rollResultData: any = null

    public _lineCount = 0;
    public _lineSize = [];
    public _lineID = [];
    public _lineIcon = [];
    public _lineTimes = [];
    public itemData = [];
    public elementNode:Array<Array<Node>> = [];
    public elementJS: Array<Array<LBItem>> = [];
    public tempValue = [];
    public _startRollTime = 0;

    onLoad() {
        this.linesArr = [[0, 1, 2, 3, 4], [10, 11, 12, 13, 14], [20, 21, 22, 23, 24], [0, 11, 22, 13, 4], [20, 11, 2, 13, 24], [0, 1, 12, 23, 24], [20, 21, 12, 3, 4], [10, 21, 2, 23, 14], [10, 1, 22, 3, 14], [0, 11, 2, 13, 4], [20, 11, 22, 13, 24], [10, 1, 12, 23, 14], [10, 21, 12, 3, 14], [0, 11, 12, 13, 4], [20, 11, 12, 13, 24], [10, 1, 2, 3, 14], [10, 21, 22, 23, 14], [0, 21, 22, 23, 4], [20, 1, 2, 3, 24], [0, 1, 22, 3, 4], [20, 21, 2, 23, 24], [10, 11, 2, 13, 14], [10, 11, 22, 13, 14], [0, 21, 2, 23, 4], [20, 1, 22, 3, 24], [20, 1, 12, 23, 4], [0, 21, 12, 3, 24], [0, 21, 12, 23, 4], [20, 1, 12, 3, 24], [20, 11, 2, 3, 14], [0, 11, 22, 23, 14], [0, 11, 2, 13, 24], [20, 11, 22, 13, 4], [10, 1, 22, 13, 24], [10, 21, 2, 13, 4], [20, 21, 2, 3, 4], [0, 1, 22, 23, 24], [0, 1, 12, 13, 24], [20, 21, 12, 13, 4], [0, 11, 12, 23, 24], [20, 11, 12, 3, 4], [20, 11, 2, 3, 4], [0, 11, 22, 23, 24], [10, 1, 2, 13, 14], [10, 21, 22, 13, 14], [10, 11, 2, 3, 14], [10, 11, 22, 23, 14], [20, 11, 2, 3, 24], [0, 11, 22, 23, 4], [0, 11, 12, 13, 24]];
        this._rollResultData = null;
        this._lineCount = 0;
        this._lineSize = [];
        this._lineID = [];
        this._lineIcon = [];
        this._lineTimes = [];
        this.itemData = [];
        this.elementNode = [];
        this.elementJS = [];
        this.tempValue = [];
        this._startRollTime = 0;
        this.initLists();
        this.initOthers();
    }

    initLists() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            this.elementNode[i] = [];
            this.elementJS[i] = [];
            this.itemData[i] = [];
            this.tempValue[i] = [];
            this.rollBG[i].active = true;
            for (let j = 0; j < this.maxRolItemlLen - 5; ++j) {
                this.tempValue[i][j] = this.getRandomValue();
            }
            for (let j = this.maxRolItemlLen - 5; j < this.maxRolItemlLen; ++j) {
                this.tempValue[i][j] = this.tempValue[i][j - 12];
            }
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                let item = instantiate(this.itemClone);
                // item.position.y = (this.maxRolItemlLen - 3 - j)*(this.sizec); 
                item.position = v3(item.position.x, (this.maxRolItemlLen - 3 - j) * (this.sizec))
                item.parent = this.rollBG[i];
                item.active = true;
                this.elementNode[i][j] = item;
                this.elementJS[i][j] = this.elementNode[i][j].getComponent(LBItem);
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
            }
        }
    }

    initOthers() {
    }

    isSpecialIcon(val: any) {
        return val == this.SPECIAL_ICON;
    }

    getRandomValue() {
        return Math.floor(Math.random() * 100) % 10;
    }

    resetRollingItemValue(i: any) {
        for (let j = 9; j < this.maxRolItemlLen - 5; ++j) {
            this.tempValue[i][j] = this.getRandomValue();
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
        }
        for (let j = this.maxRolItemlLen - 5; j < this.maxRolItemlLen; ++j) {
            this.elementNode[i][j].active = true;
        }
    }

    resetItemCounts() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                this.elementJS[i][j].resetCount();
            }
        }
    }

    resetItemsShow() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                this.elementJS[i][j].showNormal();
            }
        }
    }

    setItemColInfo(i: any, dIdx: any) {
        for (let j = this.maxRolItemlLen - 5; j < this.maxRolItemlLen; ++j) {
            this.elementNode[i][j - this.maxRolItemlLen + dIdx - 1].active = true;
            this.elementNode[i][j].active = true;
            this.tempValue[i][j] = this.tempValue[i][j - this.maxRolItemlLen + dIdx - 1];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
        }
    }

    startRollActions() {
        this.bGameEnd = false;
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.resetItemCounts();
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let rollbg = this.rollBG[i];
            rollbg.active = true;
            // rollbg.y = 0;
            rollbg.position = v3(rollbg.position.x, 0)
            // rollbg.stopAllActions();
            Tween.stopAllByTarget(rollbg)
            for (let j = 4; j < 9; ++j) {
                this.tempValue[i][j] = this.tempValue[i][j + 12];
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
            }
            tween(rollbg)
                .sequence(
                    tween().to(1, { y: -12 * this.sizec }),
                    tween().call(() => { rollbg.position = v3(rollbg.position.x, 0), this.resetRollingItemValue(i) })
                )
                .repeatForever()
                .start()
        }
        this._startRollTime = new Date().getTime();
    }

    public delayTime = 0
    public bQuick = false;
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
        if (bQuick || justEnd) {
            for (let i = 0; i < this.MAX_COL_NUM; ++i) {
                tween(this.node)
                    .delay(leftTime / 1000)
                    .call(() => {
                        this.rollEnds(i);
                        if (i >= this.MAX_COL_NUM - 1) {
                            this.delayShowPrizes(1000);
                        }
                    })
                    .start()
            }
            return;
        }
        tween(this.node)
            .delay(leftTime / 1000)
            .call(() => {
                this.rollEnds(0);
            })
            .start()
    }

    rollEnds(i: any) {
        if (i == 0) {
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
                    rollbg.position = v3(rollbg.position.x, 0);
                })
                .start()
            return;
        }
        tween(rollbg)
            .to(lastTime, { position: v3(rollbg.position.x, destY - 50) })
            .call(() => {
                this.rollEnds(i + 1);
            })
            .to(0.1, { position: v3(rollbg.position.x, destY) }, { easing: 'sineInOut' })
            .call(() => {
                this.setItemColInfo(i, destIdx);
                // rollbg.y = 0;
                rollbg.position = v3(rollbg.position.x, 0);
            })
            .start()
    }

    delayShowPrizes(delayTime: number) {
        tween(this.node)
            .delay(delayTime / 1000)
            .call(() => {
                this.bGameEnd = true;
                this.showPrizes();
            })
            .delay(0.6)
            .call(() => {
            })
            .start()
    }

    public _hasSpecial = false;
    showPrizes() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.elementJS[i][j + 17].showLightAniNoScale();
                if (this._hasSpecial) {
                    this.elementJS[i][j + 17].showSpecialAni();
                }
            }
        }
        tween(this.node)
            .delay(2.5)
            .call(() => {
                this.resetItemsShow();
            })
            .delay(0.5)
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
        for (let k = 0; k < count; ++k) {
            let idx = lineArr[k];
            let i = idx % 10;
            let j = Math.floor(idx / 10);
            this.elementJS[i][j + 17].showLightAni();
        }
        tween(this.node)
            .delay(2)
            .call(() => {
                this.resetItemsShow();
            })
            .delay(0.5)
            .call(() => {
                this.showLines(iIndex + 1);
            })
            .start();
    }

    setRollDatas(msg: any) {
        this._rollResultData = msg;
        this.setItemDatas(msg.m_desk_data);
        this._hasSpecial = msg.m_kongming == 1;
        this._lineCount = msg.m_line_count;
        this._lineID = msg.m_line_id;
        this._lineSize = msg.m_line_size;
        this._lineIcon = msg.m_line_icon;
        this._lineTimes = msg.m_line_times;
        this.analyzeLinesData();
        this.doOthersWithResultData();
    }

    setItemDatas(itemData: any) {
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.tempValue[j][i + 1] = itemData[i][j];
                this.elementJS[j][i + 1].setValue(itemData[i][j], this.itemSpines[this.tempValue[i][j]], this.isSpecialIcon(this.tempValue[i][j]));
            }
        }
        log("[setItemDatas] this.tempValue", this.tempValue);
        log("[setItemDatas] itemData", itemData);
    }

    public _allTimers = 0;
    analyzeLinesData() {
        this._allTimers = 0;
        for (let i = 0; i < this._lineCount; ++i) {
            let lineID = this._lineID[i];
            let lineArr = this.linesArr[lineID];
            this._allTimers += this._lineTimes[i];
            for (let j = 0; j < this._lineSize[i]; ++j) {
                let idx = lineArr[j];
                let x = idx % 10;
                let y = Math.floor(idx / 10);
                this.elementJS[x][y + 17].addCount();
            }
        }
    }

    doOthersWithResultData() {
        log("[doOthersWithResultData] todo")
    }

    playEffect(effName: string, needStop = false) {
        // ScenceManager.Instance().getGameComponent().playEffect(effName, needStop); 
        this.node.parent.getComponent(LBGameBase).playEffect(effName, needStop)
    }

    playLPEffect(effName: string, needStop = false) {
        // ScenceManager.Instance().getGameComponent().playLPEffect(effName, needStop); 
        this.node.parent.getComponent(LBGameBase).playLPEffect(effName, needStop)
    }

    update(dt: any) {
        // log("[LBRollPanel] update")
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let yy = this.rollBG[i].position.y;
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                let dy = this.elementNode[i][j].position.y + yy;
                this.elementNode[i][j].active = (dy > -2 * this.sizec) && (dy < 2 * this.sizec);
            }
        }
    }

    showEnterScatter(){

    }
}

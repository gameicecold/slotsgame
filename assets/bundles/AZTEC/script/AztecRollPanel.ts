import { _decorator, instantiate, Node, v3, Animation, Tween, tween, UITransform, Label, Button, UIOpacity, log } from 'cc';
const { ccclass, menu, property } = _decorator;


import { LBRollPanel } from '../../Hall/script/Game/LB/LBRollPanel';
import { AztecItem } from './AztecItem';
import { AztecGameProtocol, CMD_AZ_Result } from './AztecGameProtocol';
import SceneManager from '../../../Script/Model/SceneManager';
const arr_posX = [-364, -182, 0, 182, 364];
@ccclass('AztecRollPanel')
@menu('Game/Aztec/RollPanel')
export class AztecRollPanel extends LBRollPanel {
    @property([Node])
    public resultRollBg: Array<Node> = [];
    @property(Node)
    public aniNode: Node = null;
    @property(Node)
    public itemLayer: Node = null;
    @property(Node)
    public endLayer: Node = null;
    @property(Node)
    public fraLayer: Node = null;
    @property(Node)
    public lineWinNode: Node = null;
    @property(Node)
    public itemRectAni: Node = null;
    @property(Node)
    public itemMaskNode: Node = null;
    @property(Node)
    public selectLineNode: Node = null;
    @property
    public bSpecialGame = false;

    public isInRespelling = false;
    public isScroll = false;
    public selectLineIndex = -1;
    public titleNode: Node = null;
    public rollBgIsScroll = [];
    public rollBgisStop = [];
    public isFast = false;
    public isFastStop = false;
    public resultNode: Array<Array<Node>> = [];
    public resultItem: Array<Array<AztecItem>> = [];
    public maskValue = [];
    public wildValue = [];
    public lastWildValue = [];
    public isRecieveData = false;

    public elementJS: Array<Array<AztecItem>> = [];

    initLists() {
        this.titleNode = this.node.getChildByName("slot_title");
        this.isScroll = false;
        this.rollBgIsScroll = [];
        this.rollBgisStop = [];
        this.isFast = false;
        this.isFastStop = false;
        this.resultNode = [];
        this.resultItem = [];
        this.maskValue = [];
        this.wildValue = [];
        this.lastWildValue = [];
        this.selectLineIndex = -1;
        this.isInRespelling = false;
        this.isRecieveData = false;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            this.elementNode[i] = [];
            this.elementJS[i] = [];
            this.resultNode[i] = [];
            this.resultItem[i] = [];
            this.itemData[i] = [];
            this.tempValue[i] = [];
            this.maskValue[i] = [];
            this.wildValue[i] = [];
            this.lastWildValue[i] = [];
            this.rollBG[i].active = true;
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                this.tempValue[i][j] = 12;//this.getRandomValue(8); 
                this.maskValue[i][j] = 0;
                this.wildValue[i][j] = 0;
                this.lastWildValue[i][j] = 0;
                let item = instantiate(this.itemClone);
                // item.y = (j - 4) * (this.sizec);
                item.position = v3(item.position.x, (j - 4) * (this.sizec))
                item.parent = this.rollBG[i];
                item.active = true;
                this.elementNode[i][j] = item;
                this.elementJS[i][j] = this.elementNode[i][j].getComponent(AztecItem);
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, true);
                let resultItem = instantiate(this.itemClone);
                // resultItem.y = (j - 4) * (this.sizec);
                resultItem.position = v3(resultItem.position.x, (j - 4) * (this.sizec))
                // resultItem.parent = this.resultRollBg[i];
                this.resultRollBg[i].addChild(resultItem)
                resultItem.active = true;
                this.resultNode[i][j] = resultItem;
                this.resultItem[i][j] = this.resultNode[i][j].getComponent(AztecItem);
                this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, !(j < 6 && j > 2));
            }
        }
    }

    public goldTimes = [];
    public endNode = [];
    public endNodeJS: Array<Array<AztecItem>> = [];
    public itemRectAnis: Array<Array<Node>> = [];
    public wildLineNodes: Array<Node> = [];
    public wildLineJS: Array<AztecItem> = [];
    public wildIconNodes: Array<Array<Node>> = [];
    public wildIconJS: Array<Array<AztecItem>> = [];
    public lineResultNodes: Array<Array<Node>> = [];
    public lineResultJS: Array<Array<AztecItem>> = [];
    public rectAniDuration = 0;

    initOthers() {
        this.goldTimes = [50, 100, 200, 500, 1000, 2000, 5000, 10000];
        this.endNode = [];
        this.endNodeJS = [];
        this.endLayer.removeAllChildren();
        this.fraLayer.removeAllChildren();
        this.itemRectAnis = [];
        this.wildLineNodes = [];
        this.wildLineJS = [];
        this.wildIconNodes = [];
        this.wildIconJS = [];
        this.lineResultNodes = [];
        this.lineResultJS = [];
        this.rectAniDuration = this.itemRectAni.getComponent(Animation).defaultClip.duration;
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            this.endNode[i] = [];
            this.endNodeJS[i] = [];
            this.itemRectAnis[i] = [];
            this.wildIconNodes[i] = [];
            this.wildIconJS[i] = [];
            this.lineResultNodes[i] = [];
            this.lineResultJS[i] = [];
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                let item = instantiate(this.itemClone);
                // item.x = this.rollBG[j].x;
                // item.y = (1 - i) * (this.sizec);
                item.position = v3(this.rollBG[j].position.x, (1 - i) * (this.sizec))
                item.parent = this.endLayer;
                item.active = false;
                this.endNode[i][j] = item;
                this.endNodeJS[i][j] = this.endNode[i][j].getComponent(AztecItem);
                this.endNodeJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, false);
                if (i == 0) {
                    let lineItem = instantiate(this.itemClone);
                    // lineItem.x = this.rollBG[j].x;
                    // lineItem.y = 0;
                    lineItem.position = v3(this.rollBG[j].position.x, 0)
                    lineItem.parent = this.fraLayer;
                    this.wildLineNodes[j] = lineItem;
                    this.wildLineJS[j] = this.wildLineNodes[j].getComponent(AztecItem);
                    this.wildLineJS[j].setValue(AztecGameProtocol.WILD_ICON, this.itemSpines, false);
                    this.wildLineNodes[j].active = false;
                }
                let lineResultNode = instantiate(this.itemClone);
                // lineResultNode.x = this.rollBG[j].x;
                // lineResultNode.y = (1 - i) * (this.sizec);
                lineResultNode.position = v3(this.rollBG[j].position.x, (1 - i) * (this.sizec))
                lineResultNode.parent = this.fraLayer;
                lineResultNode.active = false;
                this.lineResultNodes[i][j] = lineResultNode;
                this.lineResultJS[i][j] = this.lineResultNodes[i][j].getComponent(AztecItem);
                this.lineResultJS[i][j].setValue(this.tempValue[i][5 - j], this.itemSpines, false);
                let wildItem = instantiate(this.itemClone);
                // wildItem.x = this.rollBG[j].x;
                // wildItem.y = (1 - i) * (this.sizec);
                wildItem.position = v3(this.rollBG[j].position.x, (1 - i) * (this.sizec))
                wildItem.parent = this.fraLayer;
                wildItem.active = false;
                this.wildIconNodes[i][j] = wildItem;
                this.wildIconJS[i][j] = this.wildIconNodes[i][j].getComponent(AztecItem);
                this.wildIconJS[i][j].setValue(AztecGameProtocol.SMALL_FREE_ICON, this.itemSpines, false);
                let itemRectAni = instantiate(this.itemRectAni);
                // itemRectAni.x = this.rollBG[j].x;
                // itemRectAni.y = (1 - i) * (this.sizec);
                itemRectAni.position = v3(this.rollBG[j].position.x, (1 - i) * (this.sizec))

                itemRectAni.parent = this.fraLayer;
                itemRectAni.active = false;
                this.itemRectAnis[i][j] = itemRectAni;
            }
        }
        this.endLayer.active = true;
        this.lineWinNode.active = false;
    }

    resetView() {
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
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let rollbg = this.rollBG[i];
            rollbg.active = true;
            // rollbg.y = 1620;
            rollbg.position = v3(rollbg.position.x, 1620)
            Tween.stopAllByTarget(rollbg);
            // rollbg.stopAllActions();
        }
    }

    getRandomValue(num: any = null) {
        return Math.floor(Math.random() * 100) % (num ?? 14);
    }

    getRandomGoldValue() {
        let val = Math.floor(Math.random() * 10000);
        if (val < 5055) {
            return this.goldTimes[0];
        } else if (val < 7555) {
            return this.goldTimes[1];
        } else if (val < 9055) {
            return this.goldTimes[2];
        } else if (val < 9555) {
            return this.goldTimes[3];
        } else if (val < 9805) {
            return this.goldTimes[4];
        } else if (val < 9930) {
            return this.goldTimes[5];
        } else if (val < 9980) {
            return this.goldTimes[6];
        } else {
            return this.goldTimes[7];
        }
    }

    startRollActions() {
        this.itemLayer.active = true;
        this.endLayer.active = false;
        this.itemMaskNode.active = false;
        this.isRecieveData = false;
        this.bGameEnd = false;
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.resetItemCounts();
        this.hideItemRectAni();
        this.isFast = false;
        this.isFastStop = false;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            this.rollBgIsScroll[i] = false;
            this.rollBgisStop[i] = false;
        }
        if (this.bSpecialGame && this.selectLineIndex >= 0) {
            this.wildLineJS[this.selectLineIndex].showItemAni(AztecGameProtocol.ANIMATION_WOMAN_NORMAL);
        }
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let rollbg = this.resultRollBg[i];
            rollbg.active = true;
            // rollbg.y = 0;
            rollbg.position = v3(rollbg.position.x, 0)
            // rollbg.stopAllActions();
            Tween.stopAllByTarget(rollbg)
            // this.rollBG[i].y = rollbg.y + rollbg.height;//1350 
            let rposy = rollbg.position.y + rollbg.getComponent(UITransform).height
            this.rollBG[i].position = v3(rollbg.position.x, rposy);
            // log("[startRollActions] posY", rposy)
            tween(rollbg)
                .delay(0.1 * i)
                .by(0.2, { position: v3(0, 60) })
                .call(() => {
                    if (i == 0) {
                        this.isScroll = true;
                        if (this.isRecieveData) {
                            SceneManager.getInstance().currGameSceneScript.getGameComponent().changeBtnState(true);
                        }
                    }
                    this.rollBgIsScroll[i] = true;
                })
                .delay(0.05)
                .call(() => {
                    this.resetRollingItemValue(i);
                })
                .start();
        }
        this._startRollTime = new Date().getTime();
    }

    public freeCount = 0;
    public bonusCount = 0;
    openPrizes(justEnd: any, bQuick: any) {
        if (this.bGameEnd == true) {
            return;
        }
        let endTime = new Date().getTime();
        let leftTime = 800;
        this.delayTime = 0.2;
        if (leftTime < 0 || justEnd) {
            leftTime = 400;
        }
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.freeCount = 0;
        this.bonusCount = 0;
        if (bQuick || justEnd) {
            for (let i = 0; i < this.MAX_COL_NUM; ++i) {
                tween(this.node)
                    .delay(this.delayTime)
                    .call(() => {
                        if (i == 0) this.isScroll = false;
                        this.rollBgIsScroll[i] = false;
                        this.rollBgisStop[i] = false;
                        this.justEnd(i);
                        if (i >= 4) {
                            this.delayShowPrizes(200);
                        }
                    })
                    .start()
            }
            return;
        }
        tween(this.node)
            .delay(leftTime / 1000)
            .call(() => {
                this.rollBgisStop[0] = true;
            })
            .start()
    }

    setItemColInfo(i: any, dIdx: any) {
        for (let j = this.maxRolItemlLen - 5; j < this.maxRolItemlLen; ++j) {
            this.elementNode[i][j - this.maxRolItemlLen + dIdx - 1].active = true;
            this.elementNode[i][j].active = true;
            this.tempValue[i][j] = this.tempValue[i][j - this.maxRolItemlLen + dIdx - 1];
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, true);
        }
        this.playEffect("line" + i);
    }

    resetItemCounts() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                if (j <= 2) {
                    this.lineResultJS[j][i].showNormal();
                    this.lineResultNodes[j][i].active = false;
                }
                this.resultItem[i][j].resetCount();
            }
        }
    }

    resetRollingItemValue(i: any) {
        // log("[resetRollingItemValue] i", i)
        for (let j = 0; j < this.maxRolItemlLen; ++j) {
            this.resultItem[i][j].setValue(this.getRandomValue(), this.itemSpines, true);
            this.elementJS[i][j].setValue(this.getRandomValue(), this.itemSpines, true);
        }
    }

    quickEnd(i: any) {
    }

    justEnd(i: any) {
        if (i >= this.MAX_COL_NUM) {
            return;
        }
        let resultRollbg = this.resultRollBg[i];
        // resultRollbg.stopAllActions();
        Tween.stopAllByTarget(resultRollbg)
        // resultRollbg.y = 0;
        resultRollbg.position = v3(resultRollbg.position.x, 0)
        // this.rollBG[i].stopAllActions();
        Tween.stopAllByTarget(this.rollBG[i])

        // this.rollBG[i].y = 1620;
        this.rollBG[i].position = v3(this.rollBG[i].position.x, 1620);
        let destY = 0;
        let startIndex = 5;
        let isAppearScatter = 0;
        let isAppearBonus = 0;
        for (let j = startIndex; j >= 3; j--) {
            if (this.maskValue[i][j] == AztecGameProtocol.MASK_ICON) {
                this.resultItem[i][j].setValue(AztecGameProtocol.MASK_ICON, this.itemSpines, false)
            } else {
                this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, false)
            }
            if (this.tempValue[i][j] == AztecGameProtocol.FREE_ICON) {
                isAppearScatter = j;
            } else if (this.tempValue[i][j] == AztecGameProtocol.BONUS_ICON) {
                isAppearBonus = j;
            }
        }
        this.resultItem[i][6].setValue(this.getRandomValue(), this.itemSpines, false)
        this.resultItem[i][2].setValue(this.getRandomValue(), this.itemSpines, false)
        tween(resultRollbg)
            .to(0.2, { position: v3(resultRollbg.position.x, destY - 40) })//, {easing: 'sineIn'} 
            .call(() => {
                if (isAppearScatter) {
                    this.resultItem[i][isAppearScatter].showItemAni(AztecGameProtocol.ANIMATION_FREE_NORMAL);
                } else if (isAppearBonus > 0) {
                    this.resultItem[i][isAppearBonus].showItemAni(AztecGameProtocol.ANIMATION_BONUS_NORMAL);
                }
                if (i == 4) {
                    this.playEffect("reelstop" + (i + 1));
                }
            })
            .to(0.05, { position: v3(resultRollbg.position.x, destY) })//, {easing: 'sineOut'} 
            .start();
    }

    public fastIndex = 0;
    hotRolls(i: any) {
        if (i >= this.MAX_COL_NUM) {
            let delayTime = 600;
            if (this.bSpecialGame) {
                delayTime = 1200;
            }
            this.delayShowPrizes(delayTime);
            return;
        }
        if (this.fastIndex != i) {
            this.fastIndex = i;
            this.isFast = true;
            let fastDelayTime = 1.5;
            this.rollBgIsScroll[i] = true;
            this.playEffect("anticipation_start");
            tween(this.node)
                .delay(fastDelayTime)
                .call(() => {
                    if (i < 4) {
                        if (!this.isPlaying("anticipation")) {
                            this.playEffect("anticipation", true);
                        }
                    }
                    this.rollBgisStop[i] = true;
                    this.isFastStop = i == 4;
                })
                .start();
        }
        this.playLPEffect("hotroll");
        this.aniNode.active = true;
        // this.aniNode.x = this.resultRollBg[i].x;
        this.aniNode.position = v3(this.resultRollBg[i].position.x, this.aniNode.position.y)
        this.aniNode.getComponent(Animation).play("lineItemRectAni");
    }

    rollEnds(i: any) {
        if (i == 0) {
            SceneManager.getInstance().currGameSceneScript.getGameComponent().onGameEnd();
        }
        let fastDelayTime = 0
        if ((this.freeCount == 2 || this.bonusCount == 2) && !this.isFastStop && this.fastIndex != i) {
            this.hotRolls(i);
            return;
        } else {
            this.aniNode.active = false;
            if (this.isPlaying("anticipation")) {
                this.stopEffect("anticipation");
            }
        }
        if (i > 4) {
            this.isFast = false;
            this.isScroll = false;
            this.aniNode.active = false;
            if (this.isPlaying("anticipation")) {
                this.stopEffect("anticipation");
            }
            let delayTime = 200;
            this.delayShowPrizes(delayTime);
            return;
        }
        let isAppearScatter = 0;
        let isAppearBonus = 0;
        let appearFisherIndex = 0;
        for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
            if (this.tempValue[i][5 - j] == AztecGameProtocol.FREE_ICON) {
                this.freeCount++;
                isAppearScatter = 5 - j;
            } else if (this.tempValue[i][5 - j] == AztecGameProtocol.BONUS_ICON) {
                this.bonusCount++;
                isAppearBonus = 5 - j;
            }
        }
        let resultRollbg = this.resultRollBg[i]
        let destY = 0;
        for (let j = 5; j >= 3; j--) {
            if (this.maskValue[i][j] == AztecGameProtocol.MASK_ICON) {
                this.resultItem[i][j].setValue(AztecGameProtocol.MASK_ICON, this.itemSpines, false)
            } else {
                this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, false)
            }
        }
        this.resultItem[i][6].setValue(this.getRandomValue(), this.itemSpines, false)
        this.resultItem[i][2].setValue(this.getRandomValue(), this.itemSpines, false)
        var downTime = this.isFast ? 1.5 : 0.2;
        var upTime = this.isFast ? 0.225 : 0.075;
        tween(resultRollbg)
            .call(() => {
                if (i + 1 <= 4) {
                    this.rollBgisStop[i + 1] = true;
                }
                this.rollBgisStop[i] = !this.isFast;
            })
            .to(downTime, { position: v3(resultRollbg.position.x, destY - 60) }, { easing: this.isFast ? 'expoOut' : 'sineOut' })//, {easing: 'sineIn'} 
            .call(() => {
                if (isAppearScatter > 0) {
                    this.resultItem[i][isAppearScatter].showItemAni(AztecGameProtocol.ANIMATION_FREE_NORMAL);
                } else if (isAppearBonus > 0) {
                    this.resultItem[i][isAppearBonus].showItemAni(AztecGameProtocol.ANIMATION_BONUS_NORMAL);
                }
                this.playEffect("reelstop" + (i + 1));
            })
            .to(upTime, { position: v3(resultRollbg.position.x, destY) }, { easing: this.isFast ? 'expoOut' : 'sineOut' })
            .call(() => {
            })
            .delay(0.1)
            .call(() => {
                this.rollBgisStop[i] = false;
                if (i == 4) {
                    this.rollEnds(i + 1);
                }
            })
            .start();
        let rollbg = this.rollBG[i]
        let dest = -1620;
        tween(rollbg)
            .to(downTime - 0.2, { position: v3(rollbg.position.x, dest) }, { easing: 'sineOut' })
            .delay(0.5)
            .call(() => {
                this.rollBG[i].active = true;
                // this.rollBG[i].y = 1620;
                this.rollBG[i].position = v3(this.rollBG[i].position.x, 1620)
            })
            .start();
    }

    public hasBonus = false;
    public hasReSpin = false;

    delayShowPrizes(delayTime: any) {
        let extraDelayTime = 0.3;
        let addDelayTime = 0;
        if (this._hasSpecial || this.hasBonus) {
            extraDelayTime = 3;
        } else if (this._rollResultData && this._rollResultData.m_mask_change_item_type >= 0) {
            addDelayTime = 3;
        } else if (this.hasReSpin || this.isInRespelling) {
            extraDelayTime = this._rollResultData.m_lottery_size > 0 ? 3 : 0.3;
        } else if (this.bSpecialGame && this._rollResultData.m_lottery_size > 0) {
            extraDelayTime = 2;
        } else if (this._rollResultData && this._rollResultData.m_lottery_size <= 0) {
            extraDelayTime = 0.05;
        }
        tween(this.node)
            .call(() => {
                this.playMaskBrokenAni();
            })
            .delay(delayTime / 1000 + addDelayTime)
            .call(() => {
                this.beforeShowPrize();
                let isShow = (this._rollResultData && this._rollResultData.m_lottery_size > 0)
                this.itemMaskNode.active = isShow;
            })
            .delay(0.3)
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameWinScore();
                if (this._hasSpecial) {
                    this.showSpecialPrize()
                } else if (this.hasBonus) {
                    this.showGoldPrize()
                } else {
                    this.bGameEnd = true;
                    this.showPrizes();
                }
            })
            .delay(extraDelayTime)
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().showGameEnd();
            })
            .start()
    }

    beforeShowPrize() {
        this.endLayer.active = true;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNode[j][i].active = true
                this.endNodeJS[j][i].showNormal();
                this.resultItem[i][5 - j].showNormal();
            }
        }
        this.itemLayer.active = false;
    }

    showGoldPrize() {
        this.playEffect("bonuslong");
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].showGoldLight();
            }
        }
    }

    showSpecialPrize() {
        this.playEffect("fsp_appear");
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].showSpecialAni();
            }
        }
    }

    showPrizes() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.playItemRectAni(j, i, this.endNodeJS[j][i].getCount() > 0);
                this.showItemMaskNode(j, i, this.endNodeJS[j][i].getCount() <= 0);
                if (this.bSpecialGame) {
                } else {
                    this.endNodeJS[j][i].showLightAni();
                }
            }
        }
        if (!this.bSpecialGame && this._rollResultData && this._rollResultData.m_lottery_size > 0) {
            tween(this.node)
                .delay(this.rectAniDuration)
                .call(() => {
                    this.resetItemsShow();
                })
                .delay(0.5)
                .call(() => {
                    this.showLines(0);
                })
                .start();
        }
    }

    showLines(iIndex: any) {
        if (iIndex >= this._lineCount) {
            this.showPrizes();
            return;
        }
        let lineID = this._lineID[iIndex];
        let lineArr = this.linesArr[lineID];
        let count = this._lineSize[iIndex];
        for (let k = 0; k < 5; ++k) {
            let idx = lineArr[k];
            let i = idx % 10;
            let j = Math.floor(idx / 10);
            this.playItemRectAni(j, i, count > k);
            this.showItemMaskNode(j, i, this.endNodeJS[j][i].getCount() <= 0);
            this.endNodeJS[j][i].showLightAni();
        }
        tween(this.node)
            .delay(this.rectAniDuration)
            .call(() => {
                this.resetItemsShow();
            })
            .delay(0.1)
            .call(() => {
                this.showLines(iIndex + 1);
            })
            .start();
    }

    public _singleLineBet = 0;
    setItemDatas(itemData: any) {
        this._singleLineBet = SceneManager.getInstance().currGameSceneScript.getGameComponent().getSingleLineBet();
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.tempValue[j][5 - i] = itemData[i][j];
                this.maskValue[j][5 - i] = this._rollResultData.m_desk_mask_data[i][j];
                this.wildValue[j][5 - i] = this._rollResultData.m_desk_wild_data[i][j];
            }
        }
    }

    setScatterInfo(gameConfig: any) {
        this._rollResultData = new CMD_AZ_Result();
        this._rollResultData.cbFreeTime = gameConfig.m_mianfei_num;
        this.selectLineIndex = gameConfig.m_freeSelectLineIndex;
        this.wildLineNodes[this.selectLineIndex].active = true;
        this.node.getChildByName("slot_title").getChildByName("freeSpinNode").getChildByName("freeTimes").getComponent(Label).string = gameConfig.m_mianfei_num + "";
        this.changeSlotTitleByType(AztecGameProtocol.STATE_FREE, true)
    }

    setSmallFreeData(gameConfig: any) {
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.wildValue[j][5 - i] = gameConfig.m_desk_wild_data[i][j];
            }
        }
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.isInRespelling = this.wildValue[j][5 - i] > 0 || this.lastWildValue[j][5 - i] > 0;
                if (this.isInRespelling) break;
            }
            if (this.isInRespelling) break;
        }
        this._rollResultData = new CMD_AZ_Result();
        this._rollResultData.m_smallFreeNum = gameConfig.m_smallFree_num;
    }

    setRollDatas(msg: any, bSpecialGame: any = false) {
        log("[setRollDatas] msg", msg)
        this._rollResultData = msg;
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.lastWildValue[j][5 - i] = this.wildValue[j][5 - i];
            }
        }
        this.setItemDatas(msg.m_desk_data);
        this._hasSpecial = msg.m_kongming == 1;
        this.hasReSpin = msg.m_isSmallFree == 1;
        this.hasBonus = msg.m_isBonus == 1;
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.isInRespelling = this.wildValue[j][5 - i] > 0 || this.lastWildValue[j][5 - i] > 0;
                if (this.isInRespelling) break;
            }
            if (this.isInRespelling) break;
        }
        this._lineCount = msg.m_line_count;
        this._lineID = msg.m_line_id;
        this._lineSize = msg.m_line_size;
        this._lineIcon = msg.m_line_icon;
        this._lineTimes = msg.m_line_times;
        this.bSpecialGame = bSpecialGame;
        this.isRecieveData = true;
        this.analyzeLinesData();
        this.doOthersWithResultData();
    }

    analyzeLinesData() {
        this.resetItemCounts();
        for (let i = 0; i < this._lineCount; ++i) {
            let lineID = this._lineID[i];
            let lineArr = this.linesArr[lineID];
            for (let j = 0; j < this._lineSize[i]; ++j) {
                let idx = lineArr[j];
                let x = idx % 10;
                let y = Math.floor(idx / 10);
                let resultType = 0;
                this.resultItem[x][5 - y].addCount();
                resultType = this.tempValue[x][5 - y];
            }
        }
    }

    doOthersWithResultData() {
        let data = this._rollResultData.m_desk_data;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].setValue(data[j][i], this.itemSpines, false);
                this.lineResultJS[j][i].setValue(data[j][i], this.itemSpines, false);
            }
        }
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].setCount(this.resultItem[i][5 - j].getCount());
            }
        }
    }

    resetItemsShow() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].resetShow();
                this.lineResultJS[j][i].showNormal();
                this.lineResultNodes[j][i].active = false;
            }
        }
    }

    public isBuyFree = false;
    showSelectLinePanel(isBuy: any) {
        SceneManager.getInstance().currGameSceneScript.getGameComponent().playBGM("fsmusic", true);
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.resetItemsShow();
        this.hideItemRectAni();
        this.selectLineNode.active = true;
        for (let i = 0; i < 5; i++) {
            var icon = this.selectLineNode.getChildByName("mask").getChildByName("icon" + i);
            var btnStart = icon.getChildByName("btnStart");
            btnStart.getComponent(Button).interactable = true;
        }
        var title = this.selectLineNode.getChildByName("title");
        var spriteDetail0 = this.selectLineNode.getChildByName("spriteDetail0");
        var spriteDetail1 = this.selectLineNode.getChildByName("spriteDetail1");
        var animationNodes: Array<Node> = [title, spriteDetail0, spriteDetail1];
        for (let i = 0; i < this.wildLineNodes.length; i++) {
            this.wildLineNodes[i].active = true;
            // this.wildLineNodes[i].opacity = 0;
            this.wildLineNodes[i].getComponent(UIOpacity).opacity = 0;
            tween(this.wildLineNodes[i].getComponent(UIOpacity))
                .delay(i * 0.15)
                .to(0.15, { opacity: 255 })
                .start();
            var icon = this.selectLineNode.getChildByName("mask").getChildByName("icon" + i);
            icon.active = true;
            for (let j = 0; j < icon.children.length; j++) {
                icon.children[j].getComponent(UIOpacity).opacity = 255;
                icon.children[j].scale = v3(1, 1, 1);
            }
            icon.getComponent(UIOpacity).opacity = 0;
            tween(icon.getComponent(UIOpacity))
                .delay(i * 0.15)
                .to(0.15, { opacity: 255 })
                .start();
            if (i <= animationNodes.length - 1) {
                animationNodes[i].scale = v3(0, 0, 0);
                animationNodes[i].getComponent(UIOpacity).opacity = 0;
                tween(animationNodes[i].getComponent(UIOpacity))
                    .delay(.2)
                    .to(0.3, { opacity: 255 })
                    .start()

                tween(animationNodes[i])
                    .delay(0.2)
                    // .parallel(
                    //     tween().to(0.3, { scale: v3(0.6, 0.6, 0.6) }),
                    //     tween().to(0.3, { opacity: 255 }),
                    // )
                    .to(0.3, { scale: v3(0.6, 0.6, 0.6) })
                    .to(0.15, { scale: v3(0.4, 0.4, 0.4) })
                    .to(0.15, { scale: v3(0.55, 0.55, 0.55) })
                    .to(0.15, { scale: v3(0.45, 0.45, 0.45) })
                    .to(0.15, { scale: v3(0.5, 0.5, 0.5) })
                    .start();
            }
        }
        this.isBuyFree = isBuy;
        this.changeSlotTitleByType(AztecGameProtocol.STATE_NORMAL, false);
        SceneManager.getInstance().currGameSceneScript.getGameComponent().showFuncBtnNode(false);
    }

    hideSelectLinePanel(customData: any) {
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        tween(this.node)
            .call(() => {
                var title = this.selectLineNode.getChildByName("title");
                var spriteDetail0 = this.selectLineNode.getChildByName("spriteDetail0");
                var spriteDetail1 = this.selectLineNode.getChildByName("spriteDetail1");
                var animationNodes = [title, spriteDetail0, spriteDetail1];
                let count = 0;
                for (let i = this.wildLineNodes.length - 1; i >= 0; i--) {
                    var icon = this.selectLineNode.getChildByName("mask").getChildByName("icon" + i);
                    for (let j = 0; j < icon.children.length; j++) {
                        tween(icon.children[j])
                            .delay(count * 0.15)
                            .call(() => {
                                tween(icon.children[j].getComponent(UIOpacity))
                                    .to(.15, { opacity: 0 })
                                    .start()
                            })
                            .to(.15, { scale: v3(0, 0, 0) })
                            // .parallel(
                            //     tween().to(0.15, { opacity: 0 }),
                            //     tween().to(0.15, { scale: v3(0, 0, 0) })
                            // )
                            .start();
                    }
                    if (count <= 2) {
                        tween(animationNodes[count])
                            .to(0.3, { scale: v3(0.6, 0.6, 0.6) })
                            .to(0.3, { scale: v3(0, 0, 0) })
                            .start();
                    }
                    count++;
                }
                this.changeSlotTitleByType(AztecGameProtocol.STATE_FREE, true);
                this.titleNode.getChildByName("freeSpinNode").getChildByName("freeTimes").getComponent(Label).string = AztecGameProtocol.FREE_COUNT_BY_LINE_INDEX[this.selectLineIndex] + "";
                SceneManager.getInstance().currGameSceneScript.getGameComponent().showFuncBtnNode(true, false);
                SceneManager.getInstance().currGameSceneScript.getGameComponent()._nFreeCount = AztecGameProtocol.FREE_COUNT_BY_LINE_INDEX[this.selectLineIndex];
            })
            .delay(0.8)
            .call(() => {
                for (let i = 0; i < this.wildLineNodes.length; i++) {
                    var icon = this.selectLineNode.getChildByName("mask").getChildByName("icon" + i);
                    for (let j = 0; j < icon.children.length; j++) {
                        icon.children[j].getComponent(UIOpacity).opacity = 255;
                        icon.children[j].scale = v3(1, 1, 1);
                    }
                }
                this.selectLineNode.active = false;
                this.node.getChildByName("endNode").getChildByName("redRect").active = true;
            })
            .delay(0.5)
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().onStartRoll(false, this.isBuyFree, customData);
                SceneManager.getInstance().currGameSceneScript.getGameComponent().setIsInBuyFreeTime(false);
                this.isBuyFree = false;
            })
            .start();
    }

    onClickSelectLineStart(event: any, customData: any) {
        if (!customData || !(customData >= 0 && customData <= 4)) return;
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        for (let i = 0; i < 5; i++) {
            var icon = this.selectLineNode.getChildByName("mask").getChildByName("icon" + i);
            var btnStart = icon.getChildByName("btnStart");
            btnStart.getComponent(Button).interactable = false;
        }
        tween(this.node)
            .call(() => {
                this.wildLineJS[customData].showItemAni(AztecGameProtocol.ANIMATION_WOMAN_ACTIVE);
                for (let i = 0; i < this.wildLineNodes.length; i++) {
                    if (customData != i) {
                        tween(this.wildLineNodes[i].getComponent(UIOpacity))
                            .to(0.5, { opacity: 0 })
                            .call(() => {
                                this.wildLineNodes[i].getComponent(UIOpacity).opacity = 255;
                                this.wildLineNodes[i].active = false;
                            })
                            .start();
                    }
                }
            })
            .delay(0.5)
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().onShakeRollAndBtn();
            })
            .delay(0.1)
            .call(() => {
                this.hideSelectLinePanel(customData);
            })
            .start()
        this.selectLineIndex = customData;
    }

    changeSlotTitleByType(titleType: any, isShow: any) {
        // this.titleNode.stopAllActions();
        Tween.stopAllByTarget(this.titleNode)
        tween(this.titleNode.getComponent(UIOpacity))
            .call(() => {
                if (titleType == AztecGameProtocol.STATE_NORMAL) {
                    this.titleNode.getChildByName("titleSprite").active = true;
                    this.titleNode.getChildByName("freeSpinNode").active = false;
                    this.titleNode.getChildByName("reFreeSprite").active = false;
                } else if (titleType == AztecGameProtocol.STATE_FREE) {
                    this.titleNode.getChildByName("titleSprite").active = false;
                    this.titleNode.getChildByName("freeSpinNode").active = true;
                } else if (titleType == AztecGameProtocol.STATE_RESPIN) {
                    this.titleNode.getChildByName("titleSprite").active = false;
                    this.titleNode.getChildByName("reFreeSprite").active = true;
                }
            })
            .to(0.3, { opacity: isShow ? 255 : 0 })
            .start();
    }

    playItemRectAni(i: any, j: any, isActive: any) {
        this.itemRectAnis[i][j].active = isActive;
        this.lineResultNodes[i][j].active = !(this.bSpecialGame && this.lineResultJS[i][j].getValue() == AztecGameProtocol.WOMAN_ICON);
        if (j == this.selectLineIndex && this.bSpecialGame && isActive) {
            this.wildLineJS[this.selectLineIndex].showItemAni(AztecGameProtocol.ANIMATION_WOMAN_ACTIVE);
            tween(this.node)
                .delay(1.0)
                .call(() => {
                    SceneManager.getInstance().currGameSceneScript.getGameComponent().onShakeRollAndBtn();
                })
                .start();
        } else if (isActive && this.lineResultJS[i][j].getValue() == AztecGameProtocol.WOMAN_ICON) {
            this.lineResultJS[i][j].showItemAni(AztecGameProtocol.ANIMATION_WILD_ACTIVE);
        }
        let animation = this.itemRectAnis[i][j].getComponent(Animation)
        animation.play("itemRectAni");
        // this.itemRectAnis[i][j].stopAllActions();
        Tween.stopAllByTarget(this.itemRectAnis[i][j])
        tween(this.itemRectAnis[i][j])
            .delay(animation.defaultClip.duration)
            .call(() => {
                this.itemRectAnis[i][j].active = false;
            })
            .start();
    }

    hideItemRectAni() {
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                // this.itemRectAnis[i][j].stopAllActions();
                Tween.stopAllByTarget(this.itemRectAnis[i][j])
                this.itemRectAnis[i][j].active = false;
            }
        }
    }

    onAnimationFinsished(i: any, j: any) {
        this.itemRectAnis[i][j].active = false;
    }

    showItemMaskNode(i: any, j: any, isShow: any) {
    }

    playMaskBrokenAni() {
        var isPlayEffect = false;
        if (this._rollResultData && this._rollResultData.m_mask_change_item_type >= 0) {
            for (let i = 0; i < AztecGameProtocol.MAX_COL_NUM; i++) {
                for (let j = 5; j >= 3; j--) {
                    if (this.resultItem[i][j].getValue() == AztecGameProtocol.MASK_ICON) {
                        this.resultItem[i][j].showItemAni(AztecGameProtocol.ANIMATION_MASK_ACTIVE, this._rollResultData.m_mask_change_item_type);
                        if (!isPlayEffect) {
                            this.playEffect("mysteryappear");
                            isPlayEffect = true;
                        }
                    }
                }
            }
        }
    }

    playSmallFreeAni() {
        let actionInterval = this.wildIconJS[0][0].getItemAni(AztecGameProtocol.ANIMATION_COUNTDOWN_ACTIVE).duration;
        var playEffectType = 0;
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                if (this.wildValue[j][5 - i] > 0) {
                    if (this.lastWildValue[j][5 - i] > 0) {
                        this.wildIconNodes[i][j].active = true;
                        let label = this.wildIconNodes[i][j].getChildByName("spriteLabel");
                        tween(this.wildIconNodes[i][j])
                            .call(() => {
                                this.wildIconJS[i][j].showItemAni(AztecGameProtocol.ANIMATION_COUNTDOWN_ACTIVE);
                                tween(label.getComponent(UIOpacity))
                                    .to(.5, { opacity: 0 })
                                    .to(.5, { opacity: 255 })
                                    .start()

                                tween(label)
                                    // .parallel(
                                    //     tween().to(0.5, { opacity: 0 }),
                                    //     tween().to(0.5, { scale: v3(0, 0, 0) })
                                    // )
                                    .to(0.5, { scale: v3(0, 0, 0) })
                                    .call(() => {
                                        this.wildIconJS[i][j].setGoldLabel(this.wildValue[j][5 - i]);
                                    })
                                    // .parallel(
                                    //     tween().to(0.5, { opacity: 255 }),
                                    //     tween().to(0.5, { scale: v3(0.5, 0.5, 0.5) })
                                    // )
                                    .to(0.5, { scale: v3(0.5, 0.5, 0.5) })
                                    .start();
                            })
                            .start();
                    } else {
                        this.wildIconNodes[i][j].active = true;
                        this.wildIconJS[i][j].setGoldLabel(this.wildValue[j][5 - i]);
                        let label = this.wildIconNodes[i][j].getChildByName("spriteLabel");
                        label.scale = v3(1, 1, 1);
                        label.getComponent(UIOpacity).opacity = 0;
                        playEffectType = 1;
                        tween(this.wildIconNodes[i][j])
                            .delay(0.5)
                            .call(() => {
                                // label.stopAllActions();
                                Tween.stopAllByTarget(label)
                                tween(label.getComponent(UIOpacity))
                                    .to(.5, { opacity: 255 })
                                    .start()

                                tween(label)
                                    // .parallel(
                                    //     tween().to(0.5, { opacity: 255 }),
                                    //     tween().to(0.5, { scale: v3(0.5, 0.5, 0.5) })
                                    // )
                                    .to(0.5, { scale: v3(0.5, 0.5, 0.5) })
                                    .start();
                            })
                            .to(0.25, { scale: v3(1.1, 1.1, 1.1) })
                            .start();
                    }
                } else {
                    if (this.lastWildValue[j][5 - i] > 0) {
                        this.wildIconNodes[i][j].active = true;
                        let label = this.wildIconNodes[i][j].getChildByName("spriteLabel");
                        tween(this.wildIconNodes[i][j])
                            .call(() => {
                                this.wildIconJS[i][j].showItemAni(AztecGameProtocol.ANIMATION_COUNTDOWN_ACTIVE);
                                tween(label.getComponent(UIOpacity))
                                    .to(.5, { opacity: 0 })
                                    .to(.5, { opacity: 255 })
                                    .start()

                                tween(label)
                                    // .parallel(
                                    //     tween().to(0.5, { opacity: 0 }),
                                    //     tween().to(0.5, { scale: v3(0, 0, 0) })
                                    // )
                                    .to(0.5, { scale: v3(0, 0, 0) })
                                    .call(() => {
                                        this.wildIconJS[i][j].setGoldLabel(this.wildValue[j][5 - i]);
                                    })
                                    // .parallel(
                                    //     tween().to(0.5, { opacity: 255 }),
                                    //     tween().to(0.5, { scale: v3(.5, .5, .5) })
                                    // )
                                    .to(.5, { scale: v3(.5, .5, .5) })
                                    .start();
                            })
                            .delay(actionInterval)
                            .call(() => {
                                this.isInRespelling = false;
                                this.wildIconNodes[i][j].active = false;
                            })
                            .start();
                    } else {
                        this.wildIconNodes[i][j].active = false;
                        this.wildIconJS[i][j].setGoldLabel(0);
                    }
                }
            }
        }
        if (playEffectType == 1) {
            this.playEffect("countnumberappear");
        } else {
            this.playEffect("countdownflip");
        }
        tween(this.node)
            .delay(2)
            .call(() => {
                SceneManager.getInstance().currGameSceneScript.getGameComponent().delayStartNextRoll(0.5);
            })
            .start();
        if (this._rollResultData.m_smallFreeNum > 0) {
        } else {
            this.changeSlotTitleByType(AztecGameProtocol.STATE_NORMAL, true);
            SceneManager.getInstance().currGameSceneScript.getGameComponent().updatePlayerScore();
        }
    }

    showWildIcon(isShow: any) {
        for (let i = 0; i < this.wildLineNodes.length; i++) {
            this.wildLineNodes[i].active = isShow;
        }
        this.selectLineIndex = isShow ? this.selectLineIndex : -1;
        this.node.getChildByName("endNode").getChildByName("redRect").active = false;
    }

    getSelectLineIndex() {
        return this.selectLineIndex;
    }

    isInRespellingState() {
        return this.isInRespelling;
    }

    isStartScroll() {
        return this.isScroll;
    }

    public curStopTime = 0;
    update(dt: any) {
        if (!this.isScroll)
            return;
        for (let i = 0; i < AztecGameProtocol.MAX_COL_NUM; i++) {
            if (this.rollBgIsScroll[i]) {
                var interval = this.isFast ? AztecGameProtocol.ROLL_FAST_SPEED : AztecGameProtocol.ROLL_NORMAL_SPEED;//GameProtocol.ROLL_NORMAL_SPEED; 
                let tmpY = this.rollBG[i].position.y - dt * interval;
                this.rollBG[i].position = v3(this.rollBG[i].position.x, tmpY)
                let rTmpY = this.resultRollBg[i].position.y - dt * interval;
                this.resultRollBg[i].position = v3(this.resultRollBg[i].position.x, rTmpY);
                if (this.rollBG[i].position.y <= -1620) {
                    // this.rollBG[i].y = this.resultRollBg[i].y + this.rollBG[i].height;
                    let retRY = this.resultRollBg[i].position.y + this.rollBG[i].getComponent(UITransform).height;
                    this.rollBG[i].position = v3(this.rollBG[i].position.x, retRY)
                }
                if (this.resultRollBg[i].position.y <= -1620) {
                    // this.resultRollBg[i].y = this.rollBG[i].y + this.resultRollBg[i].height;
                    let retPy = this.rollBG[i].position.y + this.resultRollBg[i].getComponent(UITransform).height;
                    this.resultRollBg[i].position = v3(this.resultRollBg[i].position.x, retPy)
                    if (this.rollBgisStop[i]) {
                        this.rollBgIsScroll[i] = false;
                        this.rollBgisStop[i] = false;
                        this.curStopTime = new Date().getTime();
                        this.rollEnds(i);
                    }
                }
            }
        }
    }

    playEffect(effName: any, isloop: any = false, volume: any = 100, needStop = false) {
        SceneManager.getInstance().currGameSceneScript.getGameComponent().playEffect(effName, isloop, volume, needStop);
    }

    stopEffect(effName: any) {
        SceneManager.getInstance().currGameSceneScript.getGameComponent().stopEffect(effName);
    }

    pauseEffect(effName: any) {
        SceneManager.getInstance().currGameSceneScript.getGameComponent().pauseEffect(effName);
    }

    resumeEffect(effName: any) {
        SceneManager.getInstance().currGameSceneScript.getGameComponent().resumeEffect(effName);
    }

    isPlaying(effName: any) {
        return SceneManager.getInstance().currGameSceneScript.getGameComponent().isPlaying(effName);
    }

}
import { _decorator, instantiate, Label, log, Node, sp, SpriteAtlas, Tween, tween, UIOpacity, UITransform, v3 } from 'cc';
const { ccclass, menu, property } = _decorator;


import { LBRollPanel } from '../../Hall/script/Game/LB/LBRollPanel';
import { GoldCowGameProtocol } from './GoldCowGameProtocol';
import { GoldCowItem } from './GoldCowItem';
import { GoldCowGameSence } from './GoldCowGameSence';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import GameTool from '../../../Script/Game/GameTool';
const arr_posX = [-217, 0, 217];
@ccclass('GoldCowRollPanel')
@menu('Game/GoldCow/RollPanel')
export class GoldCowRollPanel extends LBRollPanel {
    @property([Node])
    public resultRollBg: Array<Node> = [];
    @property(Node)
    public itemLayer: Node = null;
    @property(Node)
    public endLayer: Node = null;
    @property(Node)
    public fraLayer: Node = null;
    private _bSpecialGame = false;
    @property([SpriteAtlas])
    public itemSpriteFrames: Array<SpriteAtlas> = [];
    @property(Node)
    public lineNodeLeft: Node = null;
    @property(Node)
    public lineNodeRight: Node = null;
    @property(Node)
    public itemMask: Node = null;
    @property(Node)
    public timesDetailMask: Node = null;
    @property(Node)
    public scatterPanelNode: Node = null;
    @property([Node])
    public scatterRollBg: Array<Node> = [];
    @property([Node])
    public scatterResultRollBg: Array<Node> = [];
    @property(Node)
    public topTigerNode: Node = null;


    public rollBgIsScroll = [];
    public rollBgisStop = [];
    public isPlayStartSound = false;
    public resultNode = [];
    public resultItem: Array<Array<GoldCowItem>> = [];
    public scatterRollItemNode = [];
    public scatterRollItem: Array<Array<GoldCowItem>> = [];
    public scatterResultRollItemNode: Array<Array<Node>> = [];
    public scatterResultRollItem: Array<Array<GoldCowItem>> = [];
    public scatterResultItemNode: Array<Array<Node>> = [];
    public scatterResultItem: Array<Array<GoldCowItem>> = [];
    public scatterItemValue = [];
    public scatterRoundCount = 0;
    public scatterCurRound = 0;
    public detailItemNode: Array<Array<Node>> = [];
    public detailItem: Array<Array<GoldCowItem>> = [];
    public endNodeMasks = [];
    public endItemMask = [];
    public fraItemMask = [];
    public allLargetIcon = undefined;
    public allLargetIconJS: GoldCowItem = null
    public testCount = 0;
    public curWildCount = 0;
    public maxIconType = -1;
    public isAll = false;
    public isRecieveData = false;

    public elementJS: Array<Array<GoldCowItem>> = [];
    public leftLineNodes = [];
    public rightLineNodes = [];
    public lineAnis = [];
    public lineScoreNodes = [];
    public lineScoreLabels = [];

    public topTigerAni: sp.Skeleton = null;
    public tigerLightAni: sp.Skeleton = null;
    public hongBaoLightAni: sp.Skeleton = null
    public yuanbaoLeft: Node = null
    public yuanbaoRight: Node = null
    public xiangzhiLeft: Node = null
    public xiangzhiRight: Node = null
    public slotBgNode: Node = null
    public slotBgAniNode: Node = null
    public slotBgAni: sp.Skeleton = null
    public slotBgScatterNode = null
    public slotBgScatterAni: sp.Skeleton = null
    public slotBgCoinRainNode: Node = null
    public slotBgCoinRainAni: sp.Skeleton = null
    public slotBgParticleNode: Node = null
    public slotBgTigerLightNode: Node = null
    public tigerTimesSpriteNode: Node = null
    public topScatterTitleAni: Node = null
    public topScatterTitle: Node = null
    public scatterX10Mask: Node = null
    public scatterLineLightAni: Node = null
    public scatterX10Sprite: Node = null;
    public slotBgX10BgAni: Node = null
    public cowTimesSprite: Node = null

    initLists() {
        log("[tangligen] initLists")
        this.SPECIAL_ICON = GoldCowGameProtocol.SPECIAL_ICON;
        this.rollBgIsScroll = [];
        this.rollBgisStop = [];
        this.isPlayStartSound = false;
        this.resultNode = [];
        this.resultItem = [];
        this.scatterRollItemNode = [];
        this.scatterRollItem = [];
        this.scatterResultRollItemNode = [];
        this.scatterResultRollItem = [];
        this.scatterResultItemNode = [];
        this.scatterResultItem = [];
        this.scatterItemValue = [];
        this.scatterRoundCount = 0;
        this.scatterCurRound = 0;
        this.detailItemNode = [];
        this.detailItem = [];
        this.endNodeMasks = [];
        this.endItemMask = [];
        this.fraItemMask = [];
        this.allLargetIcon = undefined;
        this.allLargetIconJS = null
        this.testCount = 0;
        this.curWildCount = 0;
        this.maxIconType = -1;
        this.isAll = false;
        this.isRecieveData = false;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            this.elementNode[i] = [];
            this.elementJS[i] = [];
            this.resultNode[i] = [];
            this.resultItem[i] = [];
            this.tempValue[i] = [];
            this.rollBgIsScroll[i] = false;
            this.rollBgisStop[i] = false;
            this.scatterRollItemNode[i] = [];
            this.scatterRollItem[i] = [];
            this.scatterResultRollItemNode[i] = [];
            this.scatterResultRollItem[i] = [];
            this.endNodeMasks[i] = this.itemMask.getChildByName("mask" + (i + 1));
            this.endItemMask[i] = this.endLayer.getChildByName("endItemMask" + (i + 1));
            this.fraItemMask[i] = this.fraLayer.getChildByName("endItemMask" + (i + 1));
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                this.tempValue[i][j] = this.getRandomValue();
                if (j >= 4 && j < 8) {
                    if (i == 0) {
                        this.tempValue[i][j] = this.testCount;
                    } else if (i == 1) {
                        this.tempValue[i][j] = this.testCount;
                    } else {
                        this.tempValue[i][j] = j == 4 ? GoldCowGameProtocol.WILD_ICON : this.testCount;
                    }
                    this.testCount++;
                    if (this.testCount >= GoldCowGameProtocol.WILD_ICON) {
                        this.testCount = 0
                    }
                } else {
                    this.tempValue[i][j] = 0;
                }
                let item: Node = instantiate(this.itemClone);
                // item.y = (j - 6) * (this.sizec); 
                item.position = v3(item.position.x, (j - 6) * (this.sizec))
                // item.parent = this.rollBG[i];
                item.active = true;
                this.rollBG[i].addChild(item)
                this.elementNode[i][j] = item;
                this.elementJS[i][j] = this.elementNode[i][j].getComponent(GoldCowItem);
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, false);

                let resultItem = instantiate(this.itemClone);
                // resultItem.y = (j - 6) * (this.sizec); 
                resultItem.position = v3(resultItem.position.x, (j - 6) * (this.sizec))

                resultItem.parent = this.resultRollBg[i];
                resultItem.active = true;
                this.resultNode[i][j] = resultItem;
                this.resultItem[i][j] = this.resultNode[i][j].getComponent(GoldCowItem);
                this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, (j >= 4 && j <= 7));
                let scatterItem = instantiate(this.itemClone);
                // scatterItem.y = (j - 6) * (this.sizec); 
                scatterItem.position = v3(scatterItem.position.x, (j - 6) * (this.sizec))
                scatterItem.parent = this.scatterRollBg[i];
                scatterItem.active = true;
                this.scatterRollItemNode[i][j] = scatterItem;
                this.scatterRollItem[i][j] = this.scatterRollItemNode[i][j].getComponent(GoldCowItem);
                this.scatterRollItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, false);
                let scatterResultItem = instantiate(this.itemClone);
                // scatterResultItem.y = (j - 6) * (this.sizec); 
                scatterResultItem.position = v3(scatterResultItem.position.x, (j - 6) * (this.sizec))
                scatterResultItem.parent = this.scatterResultRollBg[i];
                scatterResultItem.active = true;
                this.scatterResultRollItemNode[i][j] = scatterResultItem;
                this.scatterResultRollItem[i][j] = this.scatterResultRollItemNode[i][j].getComponent(GoldCowItem);
                this.scatterResultRollItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, (j >= 4 && j <= 7));
            }
        }
        this.leftLineNodes = [];
        this.rightLineNodes = [];
        for (let i = 0; i < this.lineNodeLeft.children.length; i++) {
            var leftNode = this.lineNodeLeft.children[i].getChildByName("lineLight");
            var rightNode = this.lineNodeRight.children[i].getChildByName("lineLight");
            this.leftLineNodes[i] = leftNode;
            this.rightLineNodes[i] = rightNode;
            leftNode.active = false;
            rightNode.active = false;
        }
        this.lineAnis = [];
        this.lineScoreNodes = [];
        this.lineScoreLabels = [];
        for (let i = 0; i < GoldCowGameProtocol.MAX_LINE; i++) {
            var lineNode = this.itemMask.getChildByName("lineAni" + (i + 1));
            this.lineAnis[i] = lineNode;
            var lineScoreNode = this.itemMask.getParent().getChildByName("lineScore" + (i + 1));
            this.lineScoreNodes[i] = lineScoreNode;
            var lineScoreLabels = lineScoreNode.getChildByName("score").getComponent(Label);
            this.lineScoreLabels[i] = lineScoreLabels;
        }
        this.topTigerAni = this.topTigerNode.getComponent(sp.Skeleton);
        this.tigerLightAni = this.topTigerNode.getChildByName("tigerLight").getComponent(sp.Skeleton);
        this.hongBaoLightAni = this.topTigerNode.getChildByName("hongbaoLight").getComponent(sp.Skeleton);
        this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
        this.yuanbaoLeft = this.topTigerNode.getChildByName("yuanbao_left");
        this.yuanbaoRight = this.topTigerNode.getChildByName("yuanbao_right");
        this.xiangzhiLeft = this.topTigerNode.getChildByName("xiangzhiLight_left");
        this.xiangzhiRight = this.topTigerNode.getChildByName("xiangzhiLight_right");
        this.slotBgNode = this.node.getChildByName("slotBg");
        this.slotBgAniNode = this.node.getChildByName("slotBgAni");
        this.slotBgAni = this.slotBgAniNode.getComponent(sp.Skeleton);
        this.slotBgScatterNode = this.node.getChildByName("slotBgScatterAni");
        this.slotBgScatterAni = this.slotBgScatterNode.getComponent(sp.Skeleton);
        this.slotBgCoinRainNode = this.node.getChildByName("slotBgCoinRainAni");
        this.slotBgCoinRainAni = this.slotBgCoinRainNode.getComponent(sp.Skeleton);
        this.slotBgParticleNode = this.node.getChildByName("slotBgParticleAni");
        this.slotBgTigerLightNode = this.node.getChildByName("slotBgTigerLight");
        this.tigerTimesSpriteNode = this.node.getChildByName("slotBg").getChildByName("bg_top").getChildByName("tigerTimesSprite");
        this.topScatterTitleAni = this.node.getChildByName("slotBg").getChildByName("scatterTitleAnim");
        this.topScatterTitle = this.node.getChildByName("slotBg").getChildByName("scatterTitle");
        this.scatterX10Mask = this.node.getChildByName("slotBg").getChildByName("x10Mask");
        this.scatterLineLightAni = this.node.getChildByName("slotBg").getChildByName("lightAni");
        this.scatterX10Sprite = this.node.getChildByName("slotBg").getChildByName("x10Srpite");
        this.slotBgX10BgAni = this.node.getChildByName("slotBgX10BgAni");
        this.cowTimesSprite = this.node.getChildByName("cowTimesSprite");
    }

    public goldTimes = [50, 100, 200, 500, 1000, 2000, 5000, 10000];
    public endNode: Array<Array<Node>> = [];
    public endNodeJS: Array<Array<GoldCowItem>> = [];

    initOthers() {
        log("[tangligen] initOthers")
        this.goldTimes = [50, 100, 200, 500, 1000, 2000, 5000, 10000];
        this.endNode = [];
        this.endNodeJS = [];
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            this.endNode[i] = [];
            this.endNodeJS[i] = [];
            this.scatterResultItemNode[i] = [];
            this.scatterResultItem[i] = [];
            this.detailItemNode[i] = [];
            this.detailItem[i] = [];
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                let offsetY = j == 1 ? 75 : 160;
                let item = instantiate(this.itemClone);
                // item.y = (1 - i)*(this.sizec) + offsetY; 
                item.position = v3(item.position.x, (1 - i) * (this.sizec) + offsetY)
                item.parent = this.endItemMask[j];
                item.active = !((j == 0 || j == 2) && i == 0);
                this.endNode[i][j] = item;
                this.endNodeJS[i][j] = this.endNode[i][j].getComponent(GoldCowItem);
                this.endNodeJS[i][j].setValue(this.tempValue[j][7 - i], this.itemSpines, this.itemSpriteFrames, true);
                let icon = instantiate(this.itemClone);
                // icon.y = (1 - i)*(this.sizec) + offsetY;
                icon.position = v3(icon.position.x, (1 - i) * (this.sizec) + offsetY)
                icon.parent = this.fraItemMask[j];
                icon.active = !((j == 0 || j == 2) && i == 0);
                this.scatterResultItemNode[i][j] = icon;
                this.scatterResultItem[i][j] = this.scatterResultItemNode[i][j].getComponent(GoldCowItem);
                this.scatterResultItem[i][j].setValue(this.tempValue[j][7 - i], this.itemSpines, this.itemSpriteFrames, true);
                let detailItem = instantiate(this.itemClone);
                // detailItem.x = arr_posX[j]; 
                // detailItem.y = (1 - i) * (this.sizec) + offsetY; 
                detailItem.position = v3(arr_posX[j], (1 - i) * (this.sizec) + offsetY)
                detailItem.parent = this.timesDetailMask;
                detailItem.active = !((j == 0 || j == 2) && i == 0);
                this.detailItemNode[i][j] = detailItem;
                this.detailItem[i][j] = this.detailItemNode[i][j].getComponent(GoldCowItem);
                this.detailItem[i][j].setValue(this.tempValue[j][7 - i], this.itemSpines, this.itemSpriteFrames, true, true);
            }
        }
        let allLargeItem = instantiate(this.itemClone);
        // allLargeItem.y = 0; 
        allLargeItem.position = v3(allLargeItem.position.x, 0)
        allLargeItem.parent = this.endLayer;
        allLargeItem.active = false;
        this.allLargetIcon = allLargeItem;
        this.allLargetIconJS = this.allLargetIcon.getComponent(GoldCowItem);
        this.allLargetIconJS.setValue(0, this.itemSpines, this.itemSpriteFrames, true);
        this.scatterPanelNode.active = false;
        this.endLayer.active = false;
        this.fraLayer.active = false;
        this.timesDetailMask.active = true;
    }

    resetView() {
        log("[resetView]")
        this.linesArr = [
            [10, 1, 12],
            [10, 11, 12],
            [10, 11, 22],
            [20, 11, 12],
            [20, 11, 22],
            [20, 21, 22],
            [20, 21, 32],
            [30, 21, 22],
            [30, 21, 32],
            [30, 31, 32],
        ];
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let rollbg = this.rollBG[i];
            // rollbg.y = i == 1 ? 1995 : 2080; 
            let rposY = i == 1 ? 1995 : 2080;
            rollbg.position = v3(rollbg.position.x, rposY)
            // rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg)
            let resultRollbg = this.resultRollBg[i];
            let posY = i == 1 ? 75 : 160;
            resultRollbg.position = v3(resultRollbg.position.x, posY)
            // resultRollbg.y = i == 1 ? 75 : 160; 
            // resultRollbg.stopAllActions(); 
            Tween.stopAllByTarget(resultRollbg)
        }
    }

    getRandomValue(value:any = null) {
        return Math.floor(Math.random() * 100) % (value ?? 7);
    }

    showEndNodeMask(isShow: any) {
        for (let i = 0; i < GoldCowGameProtocol.MAX_COL_NUM; i++) {
            this.endNodeMasks[i].active = isShow;
        }
    }
    public isScroll = false;

    startRollActions() {
        log("[startRollActions]")
        this.itemLayer.active = true;
        this.endLayer.active = false;
        this.fraLayer.active = false;
        this.showItemTimesDetail(false);
        this.stopEffect("wallet_counting_above");
        this.playEffect("wallet_counting_above", true);
        this.bGameEnd = false;
        // this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        this.resetItemCounts();
        this.showEndNodeMask(false);
        this.resetLineAni();
        this.slotBgCoinRainNode.active = false;
        this.scatterPanelNode.active = false;
        this.slotBgCoinRainNode.active = false;
        this.slotBgParticleNode.active = false;
        this.slotBgTigerLightNode.active = false;
        this.allLargetIcon.active = false;
        this.curWildCount = 0;
        this.isRecieveData = false;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            this.rollBgIsScroll[i] = false;
            this.rollBgisStop[i] = false;
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.resultNode[i][7 - j].active = true;
            }
        }
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let rollbg = this.resultRollBg[i];
            rollbg.active = true;
            // rollbg.y = i == 1 ? 75 : 160; 
            let posY = i == 1 ? 75 : 160
            rollbg.position = v3(rollbg.position.x, posY);
            Tween.stopAllByTarget(rollbg);
            // rollbg.stopAllActions(); 
            // this.rollBG[i].y = rollbg.y + rollbg.height;//1350 
            let posY1 = rollbg.position.y + rollbg.getComponent(UITransform).height
            this.rollBG[i].position = v3(this.rollBG[i].position.x, posY1);
            tween(rollbg)
                .delay(0.1 * i)
                .by(0.2, { position: v3(0, 60, 0) })
                .call(() => {
                    if (i == 0) {
                        this.isScroll = true;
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

    openPrizes(justEnd: any, bQuick: any) {
        log("[openPrizes] justEnd", justEnd)
        if (this.bGameEnd == true) {
            return;
        }
        let endTime = new Date().getTime();
        let leftTime = 200;
        if (bQuick) {
            leftTime = 100;
        }
        if (leftTime < 0 || justEnd) {
            leftTime = 0;
        }
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.bQuick = bQuick;
        if (bQuick || justEnd) {
            for (let i = 0; i < this.MAX_COL_NUM; ++i) {
                tween(this.node)
                    .delay(0.1)
                    .call(() => {
                        if (i == 0) this.isScroll = false;
                        this.rollBgIsScroll[i] = false;
                        this.rollBgisStop[i] = false;
                        this.justEnd(i);
                        if (i >= this.MAX_COL_NUM - 1) {
                            this.delayShowPrizes(300);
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
        for (let j = 0; j < this.maxRolItemlLen; ++j) {
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, false);
        }
        this.playEffect("line" + i);
    }

    resetItemCounts() {
        log("[tangligen] resetItemCounts")
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.maxRolItemlLen; ++j) {
                this.elementJS[i][j].resetCount();
                this.resultItem[i][j].resetCount();
            }
        }
    }

    resetRollingItemValue(i: any) {
        log("[tangligen] resetRollingItemValue", i)
        for (let j = 0; j < this.maxRolItemlLen; ++j) {
            this.elementJS[i][j].setValue(this.getRandomValue(), this.itemSpines, this.itemSpriteFrames, false);
            this.resultItem[i][j].setValue(this.getRandomValue(), this.itemSpines, this.itemSpriteFrames, false);
        }
    }

    justEnd(i: any) {
        log("[tangligen] justEnd", i)
        if (i >= this.MAX_COL_NUM) {
            return;
        }
        let dest = i == 1 ? -1845 : -1760;
        let src = i == 1 ? 1995 : 2080;
        let origin = i == 1 ? 75 : 160;
        let resultRollbg = this.resultRollBg[i];
        // resultRollbg.stopAllActions();
        Tween.stopAllByTarget(resultRollbg)
        // resultRollbg.y = origin + 270;
        resultRollbg.position = v3(resultRollbg.position.x, origin + 270)
        // this.rollBG[i].stopAllActions();
        Tween.stopAllByTarget(this.rollBG[i])
        // this.rollBG[i].y = src;
        this.rollBG[i].position = v3(this.rollBG[i].position.x, src)

        let destY = origin;
        let startIndex = 7;
        for (let j = startIndex; j >= 4; j--) {
            this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, true);
        }
        tween(resultRollbg)
            .to(0.2, { position: v3(resultRollbg.position.x, destY - 40) })//, {easing: 'sineIn'} 
            .call(() => {
                if (i == 2) {
                    this.playEffect("quickStop");
                }
            })
            .to(0.05, { position: v3(resultRollbg.position.x, destY) })//, {easing: 'sineOut'} 
            .start();
    }

    hotRolls(i: any) {
    }

    rollEnds(i: any) {
        log("[tangligen] rollEnds", i)
        if (i == 0) {
            // ScenceManager.Instance().getGameComponent().onGameEnd();
            this.node.parent.getComponent(GoldCowGameSence).onGameEnd()
        }
        if (i > 2) {
            this.delayShowPrizes(300);
            return;
        }
        let isAppearScatter = 0;
        let isAppearBonus = 0;
        let appearFisherIndex = 0;
        log("rollEnds i = " + i + ", this.rollBG[i].y = " + this.rollBG[i].position.y + ", this.resultRollBg[i].y = " + this.resultRollBg[i].position.y);
        let resultRollbg = this.resultRollBg[i]
        let destY = i == 1 ? 75 : 160;
        for (let j = 7; j >= 4; j--) {
            this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, true);
        }
        var downTime = 1.0;//0.2 
        var upTime = 0.3;//0.075 
        tween(resultRollbg)
            .call(() => {
                if (i + 1 <= 2) {
                    this.rollBgisStop[i + 1] = true;
                }
            })
            .to(downTime, { position: v3(resultRollbg.position.x, destY - 50) }, { easing: 'sineOut' })//, {easing: 'sineIn'}this.isFast ? 'expoOut' :  
            .call(() => {
                this.playEffect("stop");
            })
            .to(upTime, { position: v3(resultRollbg.position.x, destY) }, { easing: 'sineOut' })
            .call(() => {
            })
            .delay(0.1)
            .call(() => {
                this.rollBgisStop[i] = false;
                if (i == 2) {
                    this.rollEnds(i + 1);
                }
            })
            .start();
        let rollbg = this.rollBG[i]
        let dest = i == 1 ? -1845 : -1760;
        let src = i == 1 ? 1995 : 2080;
        tween(rollbg)
            .to(downTime, { position: v3(rollbg.position.x, dest) }, { easing: 'sineOut' })
            .delay(0.5)
            .call(() => {
                this.rollBG[i].active = true;
                // this.rollBG[i].y = src;
                this.rollBG[i].position = v3(this.rollBG[i].position.x, src)
            })
            .start();
    }

    showAllIconAni() {
        // let scoreNodePos = ScenceManager.Instance().getGameComponent().getSocreNodeWorldPos();
        let scoreNodePos = this.node.parent.getComponent(GoldCowGameSence).getSocreNodeWorldPos();
        this.tigerTimesSpriteNode.active = true;
        this.tigerTimesSpriteNode.position = v3(-460, this.tigerTimesSpriteNode.position.y)
        this.tigerTimesSpriteNode.scale = v3(1, 1, 1);
        tween(this.tigerTimesSpriteNode)
            .sequence(
                tween().by(0.05, { y: -3 }),
                tween().by(0.05, { y: 6 }),
                tween().by(0.05, { y: -3 }),
            )
            .repeat(4)
            // .by(0.25, { x: -80 })
            .by(0.25, { position: v3(-80, 0, 0) })
            .to(0.2, { scale: v3(1.5, 1.5, 1.5) })
            .delay(0.5)
            .call(() => {
                let flyNode = instantiate(this.tigerTimesSpriteNode);
                flyNode.position = this.tigerTimesSpriteNode.position;
                flyNode.parent = this.node;
                this.tigerTimesSpriteNode.active = false;
                tween(flyNode)
                    .parallel(
                        tween().to(0.75, { position: scoreNodePos }, { easing: 'sineOut' }),
                        tween().to(0.75, { scale: v3(2, 2, 2) })
                    )
                    // .to(0.5, { opacity: 0 })
                    .start();

                tween(flyNode.getComponent(UIOpacity))
                    .delay(.75)
                    .to(.5, { opacity: 0 })
                    .start()
            })
            .start();
        this.allLargetIcon.active = true;
        this.allLargetIconJS.addCount();
        this.allLargetIconJS.setValue(this.scatterItemType, this.itemSpines, this.itemSpriteFrames, true);
        this.allLargetIconJS.showLightAni(true);
    }

    delayShowPrizes(delayTime: number, isSpecial: boolean = false) {
        log("[delayShowPrizes] delayTime", delayTime)
        this.stopEffect("wallet_counting_above");
        let extraDelayTime = this._rollResultData.m_lottery_size > 0 ? 1.0 : 0.3;
        let wildFlyTime = this.curWildCount > 0 ? 0.8 : 0;
        if (this.isAll) {
            extraDelayTime += 2.3;
        }
        tween(this.node)
            .delay(delayTime / 1000)
            .call(() => {
                if (!(this.isBonus && this.scatterRoundCount > 0)) {
                    this.showAppearAni();
                }
            })
            .delay(0.1 + wildFlyTime)
            .call(() => {
                if (this._rollResultData.m_lottery_size > 0) {
                    this.showEndNodeMask(true);
                    this.resetLineAni();
                    this.beforeShowPrize();
                }
                if (isSpecial) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_ENTER_SCATTER_WIN);
                }
                if (this.isAll) {
                    let timers = Math.floor(this._rollResultData.m_lottery_size / this.node.parent.getComponent(GoldCowGameSence).getSingleLineBet()) / GoldCowGameProtocol.MAX_LINE;
                    let winIndex = 2;
                    if (timers < 50) {
                        winIndex = 0;
                    } else if (timers < 200) {
                        winIndex = 1;
                    }
                    this.node.parent.getComponent(GoldCowGameSence).showNormalWin(winIndex, true);
                    this.showScatterX10Action();
                }
                this.showPrizes(true);
            })
            .delay(extraDelayTime)
            .call(() => {
                this.bGameEnd = true;
                this.stopEffect("bgm_feature_loop");
                this.allLargetIcon.active = false;
                this.showItemTimesDetail(true);
                this.node.parent.getComponent(GoldCowGameSence).showGameWinScore();
                this.node.parent.getComponent(GoldCowGameSence).showGameEnd();
            })
            .start()
    }

    resetLineAni() {
        for (let i = 0; i < GoldCowGameProtocol.MAX_LINE; i++) {
            this.lineAnis[i].active = false;
            this.leftLineNodes[i].active = false;
            this.rightLineNodes[i].active = false;
            this.lineScoreNodes[i].active = false;
        }
    }

    showExitScatter() {
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.slotBgCoinRainNode.active = false;
        this.slotBgTigerLightNode.active = false;
        tween(this.node)
            .to(0.5, { scale: v3(1.0, 1.0, 1.0) })
            .call(() => {
                this.showTigerAniByState(GoldCowGameProtocol.STATE_ENTER_SCATTER_WIN_EXIT);
                this.showPrizes();
            })
            .start();
        tween(this.topScatterTitleAni)
            .to(0.25, { scale: v3(0, 0, 0) })
            .call(() => {
                this.topScatterTitleAni.scale = v3(1, 1, 1);
                this.topScatterTitleAni.active = false;
            })
            .start();
        // this.topScatterTitle.stopAllActions();
        Tween.stopAllByTarget(this.topScatterTitle)
        tween(this.topScatterTitle)
            .to(0.25, { scale: v3(0, 0, 0) })
            .call(() => {
                this.topScatterTitle.scale = v3(1, 1, 1);
                this.topScatterTitle.active = false;
            })
            .start();
        tween(this.yuanbaoLeft.getComponent(UIOpacity))
            .to(0.5, { opacity: 0 })
            .call(() => {
                this.yuanbaoLeft.position = v3(-425, -45);
            })
            .start();
        tween(this.yuanbaoRight.getComponent(UIOpacity))
            .to(0.5, { opacity: 0 })
            .call(() => {
                this.yuanbaoRight.position = v3(435, -50);
            })
            .start();
    }

    showEnterScatter() {
        // this.node.stopAllActions(); 
        log("[showEnterScatter] roll panel")
        tween(this.node)
            .to(0.5, { scale: v3(0.95, .95, .95) })
            .delay(0.5)
            .call(() => {
                this.showEnterScatterResult(this.isBonus && this.scatterRoundCount > 0);
            })
            .start();
        this.yuanbaoLeft.getComponent(UIOpacity).opacity = 255;
        this.yuanbaoRight.getComponent(UIOpacity).opacity = 255;
        tween(this.yuanbaoLeft)
            .to(0.5, { position: v3(-285, 40) })
            .start();
        tween(this.yuanbaoRight)
            .to(0.5, { position: v3(295, 40) })
            .start();
        this.showTigerAniByState(GoldCowGameProtocol.STATE_ENTER_SCATTER);
    }

    showEnterScatterResult(isSuccess: any) {
        log("[showEnterScatterResult] isSuccess", isSuccess)
        if (isSuccess) {
            this.showEnterScatterSuccess();
        } else {
            this.showEnterScatterFail();
        }
    }

    showEnterScatterSuccess() {
        this.playEffect("bgm_feature_intro");
        this.showTigerAniByState(GoldCowGameProtocol.STATE_ENTER_SCATTER_SUCCESS);
        tween(this.topTigerNode)
            .delay(0.5)
            .call(() => {
                this.xiangzhiLeft.active = true;
                this.xiangzhiLeft.getComponent(sp.Skeleton).setCompleteListener((event) => {
                    this.xiangzhiLeft.getComponent(sp.Skeleton).setCompleteListener(null);
                    this.xiangzhiLeft.active = false;
                });
            })
            .delay(0.1)
            .call(() => {
                this.slotBgScatterNode.active = true;
                this.slotBgScatterAni.setCompleteListener((event) => {
                    this.slotBgScatterAni.setCompleteListener(null);
                    this.slotBgScatterNode.active = false;
                    this.playEffect("slotBgLight");
                    this.topScatterTitleAni.active = true;
                    this.topScatterTitleAni.getComponent(sp.Skeleton).setAnimation(0, "animation_shang", false);
                    this.topScatterTitleAni.getComponent(sp.Skeleton).setCompleteListener((event) => {
                        this.topScatterTitleAni.getComponent(sp.Skeleton).setCompleteListener(null);
                        if (event.animation.name == "animation_shang") {
                            this.topScatterTitleAni.getComponent(sp.Skeleton).setAnimation(0, "animation_bg2", true);
                            this.topScatterTitle.active = true;
                            tween(this.topScatterTitle)
                                .sequence(
                                    tween().to(0.2, { scale: v3(1.1, 1.1, 1.1) }),
                                    tween().to(0.2, { scale: v3(1.0, 1.0, 1.0) }),
                                    tween().delay(1.4)
                                )
                                .repeatForever()
                                .start();
                        }
                    });
                });
                this.xiangzhiRight.active = true;
                this.xiangzhiRight.getComponent(sp.Skeleton).setCompleteListener((event) => {
                    this.xiangzhiRight.getComponent(sp.Skeleton).setCompleteListener(null);
                    this.xiangzhiRight.active = false;
                });
            })
            .delay(0.5)
            .call(() => {
                this.showScatterPanel();
                this.playEffect("bgm_feature_loop", true);
            })
            .delay(3)
            .call(() => {
            })
            .start();
    }

    showEnterScatterFail() {
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        tween(this.node)
            .call(() => {
                this.rollBgisStop[0] = true;
                this.showTigerAniByState(GoldCowGameProtocol.STATE_ENTER_SCATTER_FAIL);
            })
            .to(0.5, { scale: v3(1.0, 1, 1) })
            .delay(1)
            .start();
        tween(this.yuanbaoLeft.getComponent(UIOpacity))
            .to(0.5, { opacity: 0 })
            .call(() => {
                this.yuanbaoLeft.position = v3(-425, -45);
            })
            .start();
        tween(this.yuanbaoRight.getComponent(UIOpacity))
            .to(0.5, { opacity: 0 })
            .call(() => {
                this.yuanbaoRight.position = v3(435, -50);
            })
            .start();
    }

    showScatterX10Action() {
        this.cowTimesSprite.active = true;
        this.cowTimesSprite.getComponent(UIOpacity).opacity = 255;
        // this.cowTimesSprite.x = -667;
        this.cowTimesSprite.position = v3(-667, this.cowTimesSprite.position.y)
        tween(this.cowTimesSprite)
            .call(() => { this.playEffect("x10ToCenter"); })
            .parallel(
                tween().to(0.5, { scale: v3(0.75, 0.75, 0.75) }),
                tween().to(0.5, { position: v3(-337, 0) }),
            )
            .call(() => {
                this.slotBgX10BgAni.active = true;
                this.slotBgX10BgAni.getComponent(sp.Skeleton).setAnimation(0, "animation_xia_bg", false);
                this.slotBgX10BgAni.getComponent(sp.Skeleton).setCompleteListener((event) => {
                    this.slotBgX10BgAni.getComponent(sp.Skeleton).setCompleteListener(null);
                    this.slotBgX10BgAni.active = false;
                });
            })
            .delay(1)
            .call(() => { this.playEffect("x10ToScore"); })
            .parallel(
                tween().to(0.5, { scale: v3(0.25, .25, .25) }),
                tween().to(0.5, { position: v3(60, 0) }),
            )
            // .to(0.1, { opacity: 0 })
            .delay(.1)
            .call(() => {
                this.cowTimesSprite.getComponent(UIOpacity).opacity = 0;
                // ScenceManager.Instance().getGameComponent().updateNormalWin();
                this.node.parent.getComponent(GoldCowGameSence).updateNormalWin();
            })
            .start();
    }

    showAppearAni() {
        log("[tangligen][showAppearAni] GoldCowRollPanel")
        let tigerWorldPos = v3(this.node.getComponent(UITransform).convertToWorldSpaceAR(this.topTigerNode.position));
        let tigerNodePos = v3(this.node.getComponent(UITransform).convertToNodeSpaceAR(tigerWorldPos));
        let endPos = v3(tigerNodePos.x - 175, tigerNodePos.y + 195)
        for (let i = 0; i < this.MAX_ROW_NUM; i++) {
            for (let j = 0; j < this.MAX_COL_NUM; j++) {
                if (!((j == 0 || j == 2) && i == 0) && this.endNodeJS[i][j].getValue() == GoldCowGameProtocol.WILD_ICON) {
                    tween(this.resultNode[j][7 - i])
                        .to(0.1, { scale: v3(0.65, .65, .65) })
                        .to(0.1, { scale: v3(.7, .7, .7) })
                        .call(() => {
                            this.resultItem[j][7 - i].showAppearAni();
                            let particle = instantiate(this.resultItem[j][7 - i].getParticle());
                            particle.active = true;
                            particle.parent = this.node;
                            var worldPos = this.resultNode[j][7 - i].getComponent(UITransform).convertToWorldSpaceAR(particle.position);
                            particle.position = v3(this.node.getComponent(UITransform).convertToNodeSpaceAR(worldPos));
                            let startPos = v3(particle.position.x, particle.position.y);
                            let centerPos = v3((endPos.x + particle.position.x) / 2, (endPos.y + particle.position.y) / 2);

                            this.playEffect("enterResult");
                                let retT = ExternalFun.bezierTo(particle, .5, startPos, centerPos, endPos)
                                retT.call(() => {
                                    this.playEffect("wildFlay");
                                    log("[tangligen] showAppearAni call")
                                    this.showTigerAniByState(GoldCowGameProtocol.STATE_COLLECT_WILD);
                                })
                                .removeSelf()
                                .start()

                            // tween(particle)
                            //     .call(() => {
                            //         this.playEffect("enterResult");
                            //     })
                            //     // todo
                            //     // .bezierTo(0.5, startPos, centerPos, endPos)

                            //     .call(() => {
                            //         this.playEffect("wildFlay");
                            //         this.showTigerAniByState(GoldCowGameProtocol.STATE_COLLECT_WILD);
                            //     })
                            //     .removeSelf()
                            //     .start();

                            //  todo 


                        })
                        .start();
                }
            }
        }
    }

    showTigerAniByState(state: any) {
        this.topTigerAni.clearTracks();
        this.topTigerAni.setToSetupPose();
        if (state == GoldCowGameProtocol.STATE_IDLE) {
            log("state == GoldCowGameProtocol.STATE_IDLE");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_IDLE, true);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null);
                if (event.animation.name == GoldCowGameProtocol.TIGER_IDLE) {
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_TURN_CARD) {
            log("state == GameProtocol.STATE_TURN_CARD");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_IDLE_TURN_RED_PACKAGE, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_IDLE_TURN_RED_PACKAGE) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_COLLECT_WILD) {
            log("state == GameProtocol.TIGER_COLLECT_WILD");
            this.playEffect("collectWild");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_COLLECT_WILD, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_COLLECT_WILD) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_NORMAL_WIN1) {
            log("state == GameProtocol.STATE_NORMAL_WIN1");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_NORMAL_WIN, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_NORMAL_WIN) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_NORMAL_WIN2) {
            log("state == GameProtocol.STATE_NORMAL_WIN2");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_TURN_HAND, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_TURN_HAND) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_ENTER_SCATTER) {
            log("state == GameProtocol.STATE_ENTER_SCATTER");
            this.playEffect("enterScatter");
            this.playEffect("enterScatterExtra");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_ENTER_SCATTER_START, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_ENTER_SCATTER_START) {
                    this.topTigerAni.clearTracks();
                    this.topTigerAni.setToSetupPose();
                    this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_ENTER_SCATTER_IDLE, true);
                }
            });
        }
        else if (state == GoldCowGameProtocol.STATE_ENTER_SCATTER_FAIL) {
            log("state == GameProtocol.STATE_ENTER_SCATTER_FAIL");
            this.playEffect("enterScatterFail");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_ENTER_SCATTER_EXIT, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_ENTER_SCATTER_EXIT) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_ENTER_SCATTER_SUCCESS) {
            log("state == GameProtocol.STATE_ENTER_SCATTER_SUCCESS");
            this.playEffect("enterScatterSuccess");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_SCATTER_START, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_SCATTER_START) {
                    this.slotBgCoinRainNode.active = true;
                    this.slotBgTigerLightNode.active = true;
                    this.topTigerAni.clearTracks();
                    this.topTigerAni.setToSetupPose();
                    this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_SCATTER_IDLE, true);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_ENTER_SCATTER_WIN) {
            log("state == GameProtocol.STATE_ENTER_SCATTER_WIN");
            this.playEffect("scatterWin");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_SCATTER_WIN, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_SCATTER_WIN) {
                    this.topTigerAni.clearTracks();
                    this.topTigerAni.setToSetupPose();
                    this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_SCATTER_WIN_IDLE, true);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_ENTER_SCATTER_WIN_EXIT) {
            log("state == GameProtocol.STATE_ENTER_SCATTER_WIN_EXIT");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_SCATTER_WIN_EXIT, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_SCATTER_WIN_EXIT) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
                }
            });
        } else if (state == GoldCowGameProtocol.STATE_COLLECT_WILD_SUCCESS) {
            log("state == GameProtocol.STATE_COLLECT_WILD_SUCCESS");
        } else if (state == GoldCowGameProtocol.STATE_DA_HA_QIE) {
            log("state == GameProtocol.STATE_DA_HA_QIE");
            this.playEffect("dahaqie");
            this.topTigerAni.setAnimation(0, GoldCowGameProtocol.TIGER_IDLE_DA_HA_QIE, false);
            this.topTigerAni.setCompleteListener((event) => {
                this.topTigerAni.setCompleteListener(null)
                if (event.animation.name == GoldCowGameProtocol.TIGER_IDLE_DA_HA_QIE) {
                    this.showTigerAniByState(GoldCowGameProtocol.STATE_IDLE);
                }
            });
        }
    }

    showScatterPanel() {
        this.scatterPanelNode.active = true;
        this.endLayer.active = false;
        this.itemLayer.active = false;
        this.isScroll = false;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            this.rollBgIsScroll[i] = false;
            this.rollBgisStop[i] = false;
        }
        this.scatterCurRound = 0;
        this.startScatterPanelActions();
    }

    startScatterPanelActions() {
        log("[startScatterPanelActions] this.scatterCurRound", this.scatterCurRound)
        if (this.scatterCurRound == this.scatterRoundCount) {
            // ScenceManager.Instance().getGameComponent().playBGM("bgm_mg", true);
            this.node.parent.getComponent(GoldCowGameSence).playBGM("bgm_mg", true);
            for (let i = 0; i < this.MAX_COL_NUM; i++) {
                for (let j = 0; j < this.MAX_ROW_NUM; j++) {
                    this.scatterResultItemNode[j][i].scale = v3(0.7, .7, .7);
                }
            }
            this.fraLayer.active = false;
            this.allLargetIcon.active = false;
            this.resetScatterNodeState();
            this.delayShowPrizes(300, true);
            return;
        }
        if (this.scatterCurRound == 0) {
            for (let i = 0; i < this.MAX_COL_NUM; i++) {
                var targetValue = this.getRandomValue(this.SPECIAL_ICON);
                for (let j = 0; j < this.maxRolItemlLen; j++) {
                    if (j % this.MAX_ROW_NUM == 0) {
                        if (Math.ceil(j / this.MAX_ROW_NUM) == 1)
                            targetValue = this.scatterItemValue[this.scatterCurRound][j % this.MAX_ROW_NUM][i];//this.scatterItemType; 
                        else
                            targetValue = this.getRandomValue(this.SPECIAL_ICON);
                    }
                    this.scatterRollItem[i][j].setValue(targetValue, this.itemSpines, this.itemSpriteFrames, false);
                    this.scatterResultRollItem[i][j].setValue(targetValue, this.itemSpines, this.itemSpriteFrames, false);
                }
            }
            for (let i = 0; i < this.MAX_COL_NUM; i++) {
                for (let j = 0; j < this.MAX_ROW_NUM; j++) {
                    this.scatterRollItem[i][7 - j].setValue(this.scatterItemValue[this.scatterCurRound][j][i], this.itemSpines, this.itemSpriteFrames, true);
                    this.elementJS[i][7 - j].setValue(this.tempValue[i][7 - j], this.itemSpines, this.itemSpriteFrames, false);
                    this.resultItem[i][7 - j].setValue(this.tempValue[i][7 - j], this.itemSpines, this.itemSpriteFrames, true);
                }
                let rollbg = this.resultRollBg[i];
                // rollbg.y = i == 1 ? 75 : 160;
                let posY = i == 1 ? 75 : 160
                rollbg.position = v3(rollbg.position.x, posY)
                // rollbg.stopAllActions();
                Tween.stopAllByTarget(rollbg)
                // this.rollBG[i].y = rollbg.y + rollbg.height;
                this.rollBG[i].position = v3(this.rollBG[i].position.x, rollbg.position.y + rollbg.getComponent(UITransform).height)
            }
        } else {
            this.resetScatterNodeState();
            this.slotBgAni.node.active = true;
            this.slotBgAni.setAnimation(0, "animation_glow", false);
            this.slotBgAni.setCompleteListener((event) => {
                this.slotBgAni.setCompleteListener(null);
                this.slotBgAni.node.active = false;
            });
        }
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let dest = i == 1 ? -1845 : -1760;
            let src = i == 1 ? 75 : 160;
            let top = i == 1 ? 1995 : 2080;
            log("this.scatterResultRollBg[i].y = " + this.scatterResultRollBg[i].position.y + ", this.scatterRollBg[i].y = " + this.scatterRollBg[i].position.y);
            let rollbg = this.scatterResultRollBg[i];
            rollbg.active = true;
            // rollbg.y = src;
            rollbg.position = v3(rollbg.position.x, src)
            // rollbg.stopAllActions();
            Tween.stopAllByTarget(rollbg)
            // this.scatterRollBg[i].stopAllActions();
            // this.scatterRollBg[i].y = rollbg.y + rollbg.height;
            this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, rollbg.position.y + rollbg.getComponent(UITransform).height)
            if (i == 1) {
                tween(rollbg)
                    // .to(0.5, { y: dest })
                    .to(0.5, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                        for (let i = 0; i < this.MAX_COL_NUM; i++) {
                            for (let j = 0; j < this.MAX_ROW_NUM; j++) {
                                this.scatterResultRollItem[i][7 - j].setValue(this.scatterItemValue[this.scatterCurRound][j][i], this.itemSpines, this.itemSpriteFrames, true);
                            }
                        }
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                    })
                    // .to(1.5, { y: src - 50 }, { easing: 'sineOut' })
                    .to(1.5, { position: v3(rollbg.position.x, src - 50) }, { easing: 'sineOut' })
                    .to(0.1, { position: v3(rollbg.position.x, src) }, { easing: 'sineOut' })
                    .delay(0.1)
                    .call(() => {
                        this.scatterCurRound++;
                        this.startScatterPanelActions();
                    })
                    .start();
                tween(this.scatterRollBg[i])
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    // .to(0.5, { y: src })
                    .to(0.5, { position: v3(this.scatterRollBg[i].position.x, src) })
                    // .to(1.5, { y: dest - 50 }, { easing: 'sineOut' })
                    .to(1.5, { position: v3(this.scatterRollBg[i].position.x, dest - 50) }, { easing: 'sineOut' })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    .delay(0.1)
                    .call(() => {
                        log("showScatterPanel this.scatterRollBg[i].y = " + this.scatterRollBg[i].position.y);
                    })
                    .start();
            } else {
                tween(rollbg)
                    // .to(0.5, { y: dest })
                    .to(.5, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                        for (let i = 0; i < this.MAX_COL_NUM; i++) {
                            for (let j = 0; j < this.MAX_ROW_NUM; j++) {
                                this.scatterResultRollItem[i][7 - j].setValue(this.scatterItemValue[this.scatterCurRound][j][i], this.itemSpines, this.itemSpriteFrames, true);
                            }
                        }
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(rollbg.position.x, dest) })
                    .call(() => {
                        // rollbg.y = top;
                        rollbg.position = v3(rollbg.position.x, top)
                    })
                    // .to(0.5, { y: src - 50 }, { easing: 'sineOut' })
                    .to(0.5, { position: v3(rollbg.position.x, src - 50) }, { easing: 'sineOut' })
                    // .to(1.0, { y: src }, { easing: 'sineOut' })
                    .to(1.0, { position: v3(rollbg.position.x, src) }, { easing: 'sineOut' })
                    .delay(0.1)
                    .call(() => {
                        if (i == 2) {
                            this.scatterX10Mask.active = true;
                            this.scatterLineLightAni.active = true;
                            this.scatterX10Sprite.active = true;
                            this.scatterX10Sprite.getComponent(UIOpacity).opacity = 100;
                            this.playEffect("scatterRollingStop", false);
                            tween(this.scatterX10Sprite.getComponent(UIOpacity))
                                .sequence(
                                    tween().delay(1),
                                    tween().to(0.1, { opacity: 255 }),
                                    tween().to(0.1, { opacity: 100 })
                                )
                                .repeatForever()
                                .start();
                        }
                    })
                    .start();
                tween(this.scatterRollBg[i])
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    // .to(1.0, { y: dest })
                    .to(1.0, { position: v3(this.scatterRollBg[i].position.x, dest) })
                    .call(() => {
                        // this.scatterRollBg[i].y = top;
                        this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x, top)
                    })
                    .delay(0.1)
                    .call(() => {
                        log("showScatterPanel this.scatterRollBg[i].y = " + this.scatterRollBg[i].position.y);
                    })
                    .start();
            }
        }
    }

    resetScatterNodeState() {
        this.scatterX10Mask.active = false;
        this.scatterLineLightAni.active = false;
        this.scatterX10Sprite.active = false;
        // this.scatterX10Sprite.stopAllActions();
        Tween.stopAllByTarget(this.scatterX10Sprite)
    }

    showItemTimesDetail(isShow: any) {
        this.timesDetailMask.active = isShow;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.detailItem[j][i].hideDetailBg();
            }
        }
    }

    beforeShowPrize() {
        this.endLayer.active = true;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.resultNode[i][7 - j].active = this.endNodeJS[j][i].getCount() == 0;
                this.endNode[j][i].active = this.endNodeJS[j][i].getCount() > 0 && !((i == 0 || i == 2) && j == 0);
                this.endNodeJS[j][i].showNormal();
            }
        }
        this.fraLayer.active = false;
    }

    showPrizes(isFirst: boolean = false) {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].showLightAni(false);
            }
        }
        for (let i = 0; i < this._lineCount; i++) {
            let lineID = this._lineID[i];
            this.lineAnis[lineID].active = true;
            this.leftLineNodes[lineID].active = true;
            this.rightLineNodes[lineID].active = true;
            this.lineScoreNodes[lineID].active = false;
            this.lineScoreLabels[lineID].string = GameTool.formatString2Score(this._lineTimes[i] * this.node.parent.getComponent(GoldCowGameSence).getSingleLineBet());
        }
        if (isFirst && this._lineCount > 0) {
            this.playEffect(this._lineCount > 1 ? "moreLineLight" : "lineLight");
        }
        tween(this.node)
            .delay(1.5)
            .call(() => {
                this.resetItemsShow();
            })
            .delay(0.1)
            .call(() => {
                this.showLines(0);
            })
            .start();
    }

    showLines(iIndex: any) {
        if (iIndex >= this._lineCount || this.isAll) {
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
            this.endNodeJS[j][i].showLightAni(false);
        }
        for (let i = 0; i < GoldCowGameProtocol.MAX_LINE; i++) {
            let isShow = i == lineID;
            this.lineAnis[i].active = isShow;
            this.leftLineNodes[i].active = isShow;
            this.rightLineNodes[i].active = isShow;
            this.lineScoreNodes[i].active = isShow;
        }
        tween(this.node)
            .delay(1.5)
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
        this._singleLineBet = this.node.parent.getComponent(GoldCowGameSence).getSingleLineBet();
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                this.tempValue[j][7 - i] = itemData[i][j];
            }
        }
        log("[setItemDatas]", itemData);
    }

    public winScore = 0
    public isBonus = false;
    public scatterItemType = 0;

    setRollDatas(msg: any, bSpecialGame: any = false) {
        this._rollResultData = msg;
        this.setItemDatas(msg.m_desk_data);
        for (let r = 0; r < 9; r++) {
            this.scatterItemValue[r] = [];
            for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
                this.scatterItemValue[r][i] = [];
                for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                    this.scatterItemValue[r][i][j] = msg.m_all_round_desk_data[r][i][j];
                }
            }
        }
        this._lineCount = msg.m_line_count;
        this._lineID = msg.m_line_index;
        this._lineSize = msg.m_line_size;
        this._lineIcon = msg.m_line_icon;
        this._lineTimes = msg.m_line_times;
        this._lineCount = msg.m_line_count;
        this.winScore = msg.m_lottery_size
        this.isBonus = msg.m_isBonus;
        this.scatterRoundCount = msg.m_round_num;
        this.scatterItemType = msg.m_bonusIconType;
        this.isAll = msg.m_isAll;
        this.analyzeLinesData();
        this.doOthersWithResultData();
    }

    analyzeLinesData() {
        log("[tangligen] analyzeLinesData")
        this.resetItemCounts();
        let maxIconType = this._lineIcon[0];
        for (let i = 0; i < this._lineCount; ++i) {
            let lineID = this._lineID[i];
            let lineArr = this.linesArr[lineID];
            let iconType = this._lineIcon[i];
            if (iconType > maxIconType)
                maxIconType = iconType;
            for (let j = 0; j < this._lineSize[i]; ++j) {
                let idx = lineArr[j];
                let x = idx % 10;
                let y = Math.floor(idx / 10);
                this.resultItem[x][7 - y].addCount();
            }
        }
        this.maxIconType = this._lineCount > 0 ? maxIconType : -1;
    }

    doOthersWithResultData() {
        log("[tangligen] [doOthersWithResultData]")
        let data = this._rollResultData.m_desk_data;
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                if (data[j][i] == GoldCowGameProtocol.WILD_ICON) {
                    this.curWildCount++;
                }
                this.endNodeJS[j][i].setValue(data[j][i], this.itemSpines, this.itemSpriteFrames, true);
                this.detailItem[j][i].setValue(data[j][i], this.itemSpines, this.itemSpriteFrames, true, true);
            }
        }
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].setCount(this.resultItem[i][7 - j].getCount());
            }
        }
    }

    resetItemsShow() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.endNodeJS[j][i].resetShow();
            }
        }
    }

    playEffect(effName: any, isloop: any = false, volume: any = 1, needStop = false) {
        log("[playEffect] effName", effName);
        // ScenceManager.Instance().getGameComponent().playEffect(effName, isloop, volume, needStop); 
        this.node.parent.getComponent(GoldCowGameSence).playEffect(effName, isloop, volume, needStop)
    }

    stopEffect(effName: any) {
        // ScenceManager.Instance().getGameComponent().stopEffect(effName); 
        this.node.parent.getComponent(GoldCowGameSence).stopEffect(effName)
    }

    pauseEffect(effName: any) {
        // ScenceManager.Instance().getGameComponent().pauseEffect(effName); 
        this.node.parent.getComponent(GoldCowGameSence).pauseEffect(effName)
    }

    resumeEffect(effName: any) {
        // ScenceManager.Instance().getGameComponent().resumeEffect(effName); 
        this.node.parent.getComponent(GoldCowGameSence).resumeEffect(effName)
    }

    isPlaying(effName: any) {
        // return ScenceManager.Instance().getGameComponent().isPlaying(effName); 
        return true;
    }
    public curStopTime = 0;
    update(dt: any) {
        // log("[GoldCowRollPanel] update")
        if (!this.isScroll)
            return;
        for (let i = 0; i < GoldCowGameProtocol.MAX_COL_NUM; i++) {
            if (this.rollBgIsScroll[i]) {
                var interval = GoldCowGameProtocol.ROLL_NORMAL_SPEED;//GameProtocol.ROLL_NORMAL_SPEED; 
                let posY = this.rollBG[i].position.y - dt * interval;
                this.rollBG[i].position = v3(this.rollBG[i].position.x, posY)
                let posY1 = this.resultRollBg[i].position.y - dt * interval
                this.resultRollBg[i].position = v3(this.resultRollBg[i].position.x, posY1);
                var changePosY = i == 1 ? -1370 : -1290;
                if (this.rollBG[i].position.y <= changePosY) {
                    // this.rollBG[i].y = this.resultRollBg[i].y + this.rollBG[i].height;
                    let py1 = this.resultRollBg[i].position.y + this.rollBG[i].getComponent(UITransform).height;
                    this.rollBG[i].position = v3(this.rollBG[i].position.x, py1);
                }
                if (this.resultRollBg[i].position.y <= changePosY) {
                    // this.resultRollBg[i].y = this.rollBG[i].y + this.resultRollBg[i].height;
                    let rPy1 = this.rollBG[i].position.y + this.resultRollBg[i].getComponent(UITransform).height;
                    this.resultRollBg[i].position = v3(this.resultRollBg[i].position.x, rPy1);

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

}

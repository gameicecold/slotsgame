import { _decorator, instantiate, Label, log, Node, sp, SpriteAtlas, Tween, tween, UIOpacity, UITransform, v2, v3 } from 'cc';
//import { RollPanel } from "RollPanel";
import { LBRollPanel } from '../../Hall/script/Game/LB/LBRollPanel';
//import { GameProtocol,GOLDTIGER_BUNDLE_NAME } from './GoldTigerGameConfig';
import GameTool from '../../../Script/Game/GameTool';
import { GoldTigerGameSence } from './GoldTigerGameSence';
import { GoldTigerItem } from './GoldTigerItem';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { CMD_GC_GameConfig, CMD_GC_GameResult, GOLD_TIGER_BD_NAME, GoldTigerGameProtocol } from './GoldTigerGameProtocol';
//import SceneManager from '../../../Script/Model/SceneManager';
//import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
//import { GameProtocol } from './GoldTigerGameProtocol';
const { ccclass, menu, property } = _decorator;

//import ScenceManager from 'HNScenceManager'
const arr_posX = [-654, -328, 0, 328, 660];
@ccclass('GoldTigerRollPanel')
@menu('Game/GoldTiger/RollPanel')
export class GoldTigerRollPanel extends LBRollPanel {
    @property([Node])
    //public resultRollBg = [];
    public resultRollBg: Array<Node> = [];
    @property(Node)
    public itemLayer:Node = null;
    @property(Node)
    public endLayer:Node = null;
    @property(Node)
    public fraLayer:Node = null;
    private _bSpecialGame = false;
    @property([SpriteAtlas])
    public itemSpriteFrames:Array<SpriteAtlas> = [];
    @property(Node)
    public lineNodeLeft :Node = null;
    @property(Node)
    public lineNodeRight:Node = null;
    @property(Node)
    public itemMask:Node = null;
    @property(Node)
    public timesDetailMask:Node = null;
    @property(Node)
    public scatterPanelNode:Node = null;
    @property([Node])
    public scatterRollBg :Array<Node>= [];
    @property([Node])
    public scatterResultRollBg:Array<Node> = [];

    public elementJS: Array<Array<GoldTigerItem>> = [];


    public rollBgIsScroll = []; 
    public rollBgisStop = []; 
    public isPlayStartSound = false; 
    public resultNode = []; 
    public resultItem :Array<Array<GoldTigerItem>> = []; 
    public resultIcons = []; 
    public resultNodes = []; 
    public scatterRollItemNode = []; 
    public scatterRollItem : Array<Array<GoldTigerItem>>= []; 
    public scatterResultRollItemNode : Array<Array<Node>>= []; 
    public scatterResultRollItem : Array<Array<GoldTigerItem>>= []; 
    public scatterResultItemNode: Array<Array<Node>> = []; 
    public scatterResultItem : Array<Array<GoldTigerItem>>= []; 
    public scatterItemValue = []; 
    public scatterRoundCount = 0; 
    public scatterCurRound = 0; 
    public detailItemNode : Array<Array<Node>>= []; 
    public detailItem: Array<Array<GoldTigerItem>> = []; 
    public allLargetIcon = undefined; 
    public allLargetIconJS:GoldTigerItem  = null; 
    public testCount = 0; 
    public curWildCount = 0; 
    public maxIconType = -1; 
    public isAll = false; 
    public isRecieveData = false; 
    public leftLineNodes = []; 
    public rightLineNodes = []; 

    public lineAnis = []; 
    public lineScoreNodes :Array<Node>= []; 
    public lineScoreLabels :Array<Label>= []; 
    public topTigerNode :Node = null

    public topTigerAni : sp.Skeleton= null
    public tigerLightAni: sp.Skeleton = null
    public hongBaoLightAni : sp.Skeleton= null
    public slotBgNode : Node= null
    public slotBgScatterRedPackageNode :Node= null
    public slotBgScatterRedPackageAni :sp.Skeleton= null
    public slotBgScatterNode:Node = null 
    public slotBgScatterAni : sp.Skeleton= null; 
    public slotBgCoinRainNode :Node= null
    public slotBgCoinRainAni: sp.Skeleton = null
    public slotBgParticleNode :Node= null
    public slotBgTigerLightNode :Node= null
    public tigerTimesSpriteNode:Node = null
    initLists () {
        log("[tangligen] initLists")
        this.SPECIAL_ICON = GoldTigerGameProtocol.SPECIAL_ICON; 
          // 每一列的转动开关，每一帧需要转动
        this.rollBgIsScroll = []; 
          // 每一列在接收到数据且延时之后需要停止真循环做动作展示结果时
        this.rollBgisStop = []; 
        this.isPlayStartSound = false; 
        this.resultNode = []; 
        this.resultItem = []; 
        this.resultIcons = []; 
        this.resultNodes = []; 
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
        this.allLargetIcon = undefined; 
        this.allLargetIconJS = undefined; 
        this.testCount = 0; 
        this.curWildCount = 0; 
        this.maxIconType = -1; 
        this.isAll = false; 
        this.isRecieveData = false; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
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
            for(let j = 0; j < this.maxRolItemlLen; ++j) { 
                this.tempValue[i][j] = this.getRandomValue(); 
                if (j > 2 && j < 6) { 
                    if (i == 0) { 
                        this.tempValue[i][j] = this.testCount; 
                    } else if (i == 1) { 
                        this.tempValue[i][j] = this.testCount; 
                    } else { 
                        this.tempValue[i][j] = this.testCount; 
                    } 
                    this.testCount++; 
                    if (this.testCount > GoldTigerGameProtocol.WILD_ICON) { 
                        this.testCount = 0 
                    } 
                } 
                let item :Node= instantiate(this.itemClone); 
              //  item.getPosition().y = (j - 4) * (this.sizec); 
                item.setPosition(v3(item.position.x, (j - 4) * (this.sizec)))
               item.parent = this.rollBG[i]; 
                item.active = true
              //  this.rollBG[i].addChild(item)
                this.elementNode[i][j] = item; 
                this.elementJS[i][j] =this.elementNode[i][j].getComponent(GoldTigerItem);//this.elementNode[i][j].getComponent("LBItem"); 
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, false); 
              
                let resultItem = instantiate(this.itemClone); 
               // resultItem.getPosition().y = (j - 4) * (this.sizec); 
                resultItem.setPosition(v3(resultItem.position.x, (j - 4) * (this.sizec)))
                resultItem.parent = this.resultRollBg[i]; 
               // this.resultRollBg[i].addChild(resultItem)
                resultItem.active = true; 
                this.resultNode[i][j] = resultItem; 
                this.resultItem[i][j] = this.resultNode[i][j].getComponent(GoldTigerItem)//.getComponent("LBItem"); 
                this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, (j >= 3 && j <= 5)); 
                
                
                    // scatter界面元素
                let scatterItem = instantiate(this.itemClone); 
               // scatterItem.getPosition().y = (j - 4) * (this.sizec); 
                scatterItem.setPosition(v3(scatterItem.position.x, (j - 4) * (this.sizec)))
                scatterItem.parent = this.scatterRollBg[i]; 
               // this.scatterRollBg[i].addChild(scatterItem)
                scatterItem.active = true; 
                this.scatterRollItemNode[i][j] = scatterItem; 
                this.scatterRollItem[i][j] = this.scatterRollItemNode[i][j].getComponent(GoldTigerItem)//.getComponent("LBItem"); 
                this.scatterRollItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, false); 
                let scatterResultItem = instantiate(this.itemClone); 
                //scatterResultItem.getPosition().y = (j - 4) * (this.sizec); 
                scatterResultItem.setPosition(v3(scatterResultItem.position.x, (j - 4) * (this.sizec)))
                scatterResultItem.parent = this.scatterResultRollBg[i];
                //this.scatterResultRollBg[i].addChild(scatterResultItem)
                scatterResultItem.active = true; 
                this.scatterResultRollItemNode[i][j] = scatterResultItem; 
                this.scatterResultRollItem[i][j] = this.scatterResultRollItemNode[i][j].getComponent(GoldTigerItem)//.getComponent("LBItem"); 
                this.scatterResultRollItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, (j >= 3 && j <= 5)); 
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
        for (let i = 0; i < 5; i++) { 
            var lineNode = this.itemMask.getChildByName("lineAni" + (i + 1)); 
            this.lineAnis[i] = lineNode; 
            var lineScoreNode = this.itemMask.getParent().getChildByName("lineScore" + (i + 1)); 
            this.lineScoreNodes[i] = lineScoreNode; 
            var lineScoreLabels = lineScoreNode.getChildByName("score").getComponent(Label); 
            this.lineScoreLabels[i] = lineScoreLabels; 
        } 
        this.topTigerNode = this.node.getChildByName("topTiger"); 
        this.topTigerAni = this.topTigerNode.getComponent(sp.Skeleton); 
        this.tigerLightAni = this.topTigerNode.getChildByName("tigerLight").getComponent(sp.Skeleton); 
        this.hongBaoLightAni = this.topTigerNode.getChildByName("hongbaoLight").getComponent(sp.Skeleton); 
        this.showTigerAniByState(GoldTigerGameProtocol.STATE_IDLE); 
        this.slotBgNode = this.node.getChildByName("slotBg"); 
        this.slotBgScatterRedPackageNode = this.node.getChildByName("slotBgScatterRedPackage"); 
        this.slotBgScatterRedPackageAni = this.slotBgScatterRedPackageNode.getComponent(sp.Skeleton); 
        this.slotBgScatterNode = this.node.getChildByName("slotBgScatterAni"); 
        this.slotBgScatterAni = this.slotBgScatterNode.getComponent(sp.Skeleton); 
        this.slotBgCoinRainNode = this.node.getChildByName("slotBgCoinRainAni"); 
        this.slotBgCoinRainAni = this.slotBgCoinRainNode.getComponent(sp.Skeleton); 
        this.slotBgParticleNode = this.node.getChildByName("slotBgParticleAni"); 
        this.slotBgTigerLightNode = this.node.getChildByName("slotBgTigerLight"); 
        this.tigerTimesSpriteNode = this.node.getChildByName("tigerTimesSprite"); 
    }

    public goldTimes = [50, 100, 200, 500, 1000, 2000, 5000, 10000]; 
    public endNode: Array<Array<Node>> = [];
    public endNodeJS: Array<Array<GoldTigerItem>> = [];
    initOthers () {
        this.goldTimes = [50, 100, 200, 500, 1000, 2000, 5000, 10000]; 
        this.endNode = []; 
        this.endNodeJS = []; 
        this.endLayer.removeAllChildren(); 
        this.fraLayer.removeAllChildren(); 
        for(let i = 0; i < this.MAX_ROW_NUM; ++i) { 
            this.endNode[i] = []; 
            this.endNodeJS[i] = []; 
            this.resultNodes[i] = []; 
            this.resultIcons[i] = []; 
            this.scatterResultItemNode[i] = []; 
            this.scatterResultItem[i] = []; 
            this.detailItemNode[i] = []; 
            this.detailItem[i] = []; 
            for(let j = 0; j < this.MAX_COL_NUM; ++j) { 
                let item = instantiate(this.itemClone); 
                // item.getPosition().x = this.resultRollBg[j].getPosition().x; 
                // item.getPosition().y = (1 - i)*(this.sizec); 
                item.position = v3(this.resultRollBg[j].position.x,(1 - i)*(this.sizec))
                item.parent = this.endLayer; 
                //this.endLayer.addChild(item)
                item.active = true; 
                this.endNode[i][j] = item; 
                this.endNodeJS[i][j] = this.endNode[i][j].getComponent(GoldTigerItem); 
                this.endNodeJS[i][j].setValue(this.tempValue[j][5 - i], this.itemSpines, this.itemSpriteFrames, true); 
               
                let icon = instantiate(this.itemClone); 
                // icon.getPosition().x = this.rollBG[j].getPosition().x; 
                // icon.getPosition().y = (1 - i)*(this.sizec); 
                icon.position = v3(this.rollBG[j].position.x,(1 - i)*(this.sizec))
                icon.parent = this.fraLayer; 
                icon.active = true; 
                this.scatterResultItemNode[i][j] = icon; 
                this.scatterResultItem[i][j] = this.scatterResultItemNode[i][j].getComponent(GoldTigerItem); 
                this.scatterResultItem[i][j].setValue(this.tempValue[j][5 - i], this.itemSpines, this.itemSpriteFrames, true); 
                
                // 图标倍数显示界面的元素
                let detailItem = instantiate(this.itemClone); 
                // detailItem.getPosition().x = this.rollBG[j].getPosition().x; 
                // detailItem.getPosition().y = (1 - i) * (this.sizec); 
                detailItem.position = v3(this.rollBG[j].position.x,(1 - i) * (this.sizec))
                detailItem.parent = this.timesDetailMask; 
                detailItem.active = true; 
                this.detailItemNode[i][j] = detailItem; 
                this.detailItem[i][j] = this.detailItemNode[i][j].getComponent(GoldTigerItem); 
                this.detailItem[i][j].setValue(this.tempValue[j][5 - i], this.itemSpines, this.itemSpriteFrames, true, true); 
            } 
        } 
        let allLargeItem = instantiate(this.itemClone); 
        //allLargeItem.getPosition().y = 0; 
        allLargeItem.position = v3(allLargeItem.position.x,0)
        allLargeItem.parent = this.endLayer; 
        allLargeItem.active = false; 
        this.allLargetIcon = allLargeItem; 
        this.allLargetIconJS = this.allLargetIcon.getComponent(GoldTigerItem); 
        this.allLargetIconJS.setValue(0, this.itemSpines, this.itemSpriteFrames, true); 
        this.scatterPanelNode.active = false; 
        this.endLayer.active = true; 
        this.fraLayer.active = false; 
        this.timesDetailMask.active = true; 
    }

    resetView () {
        this.linesArr = [ 
            [10,11,12], 
            [0,1,2], 
            [20,21,22], 
            [0,11,22], 
            [20,11,2], 
        ]; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let rollbg = this.rollBG[i]; 
           // rollbg.getPosition().y = 1830; 
            rollbg.setPosition(v3(rollbg.position.x,1830))
           // rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg)
            let resultRollbg = this.resultRollBg[i]; 
           // resultRollbg.getPosition().y = 0; 
            resultRollbg.setPosition(v3(resultRollbg.position.x,0))
           // resultRollbg.stopAllActions(); 
           Tween.stopAllByTarget(resultRollbg)
        } 
    }

    getRandomValue (value: any = null) {
         return Math.floor(Math.random() * 100) % (value ?? 7); 
    }
    public isScroll = false
    startRollActions () {
        this.itemLayer.active = true; 
        this.endLayer.active = false; 
        this.fraLayer.active = false; 
        this.showItemTimesDetail(false); 
        this.stopEffect("wallet_counting_above"); 
        this.playEffect("wallet_counting_above", true); 
        this.bGameEnd = false; 
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        this.resetItemCounts(); 
        this.itemMask.active = false; 
        this.resetLineAni(); 
        this.slotBgCoinRainNode.active = false; 
        this.scatterPanelNode.active = false; 
        this.slotBgCoinRainNode.active = false; 
        this.slotBgParticleNode.active = false; 
        this.slotBgTigerLightNode.active = false; 
        this.tigerTimesSpriteNode.active = false; 
        this.allLargetIcon.active = false; 
        this.curWildCount = 0; 
        this.isRecieveData = false; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            this.rollBgIsScroll[i] = false; 
            this.rollBgisStop[i] = false; 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.resultNode[i][5 - j].active = true; 
            } 
        } 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let rollbg = this.resultRollBg[i]; 
            rollbg.active = true; 
            //rollbg.y = 0;
            rollbg.position = v3(rollbg.position.x,0,rollbg.position.z)
            //rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg);

            this.rollBG[i].position =v3(this.rollBG[i].position.x,rollbg.position.y + rollbg.getComponent(UITransform).height) ;//1350 
            tween(rollbg) 
                .delay(0.1 * i) 
               // .by(0.2, {y: 60}) 
               .by(0.2, { position:v3(0,60,0)}) //rollbg.position.x
                .call(()=>{ 
                    if (i == 0) { 
                        this.isScroll = true; 
                    } 
                    this.rollBgIsScroll[i] = true; 
                }) 
                .delay(0.05) 
                .call(()=>{ 
                    this.resetRollingItemValue(i); 
                }) 
                .start(); 
        } 
        this._startRollTime = new Date().getTime(); 
    }

    openPrizes (justEnd: any, bQuick: any) {
        if(this.bGameEnd == true) { 
            return; 
        } 
        let endTime = new Date().getTime(); 
        let leftTime = 200; 
        if(bQuick) { 
            leftTime = 100; 
        } 
        if(leftTime < 0 || justEnd) { 
            leftTime = 0; 
        } 
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        this.bQuick = bQuick; 
        if(bQuick || justEnd) { 
            for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
                tween(this.node) 
                    .delay(0.1) 
                    .call(()=>{ 
                        if (i == 0) this.isScroll = false; 
                        this.rollBgIsScroll[i] = false; 
                        this.rollBgisStop[i] = false; 
                        this.justEnd(i); 
                        if(i >= this.MAX_COL_NUM - 1) { 
                            this.delayShowPrizes(300); 
                        } 
                    }) 
                    .start() 
            } 
            return; 
        } 
        tween(this.node) 
            .delay(leftTime/1000) 
            .call(()=>{ 
                this.rollBgisStop[0] = true; 
            }) 
            .start() 
    }

    setItemColInfo (i: any, dIdx: any) {
        for(let j = 0; j < this.maxRolItemlLen; ++j) { 
            this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, false); 
        } 
        this.playEffect("line"+i); 
    }

    resetItemCounts () {
        log("[tangligen] resetItemCounts")
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.maxRolItemlLen; ++j) { 
                this.elementJS[i][j].resetCount(); 
                this.resultItem[i][j].resetCount(); 
            } 
        } 
    }

    resetRollingItemValue (i: any) {
        for(let j = 0; j < this.maxRolItemlLen; ++j) { 
            this.elementJS[i][j].setValue(this.getRandomValue(), this.itemSpines, this.itemSpriteFrames, false); 
            this.resultItem[i][j].setValue(this.getRandomValue(), this.itemSpines, this.itemSpriteFrames, false); 
        } 
    }

    justEnd (i: any) {
        if(i >= this.MAX_COL_NUM) { 
            return; 
        } 
        let resultRollbg = this.resultRollBg[i]; 
        //resultRollbg.stopAllActions(); 
        Tween.stopAllByTarget(resultRollbg)
        //resultRollbg.y = 270; 
        resultRollbg.position =v3(resultRollbg.position.x,270) ; 
        //this.rollBG[i].stopAllActions(); 
        Tween.stopAllByTarget(this.rollBG[i])
        this.rollBG[i].position = v3(this.rollBG[i].position.x,1830); 
        let destY = 0; 
        let startIndex = 5; 
        for (let j = startIndex; j >= 3; j--) 
        { 
            this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, true); 
        } 
        tween(resultRollbg) 
            //.to(0.2, {y: destY - 40})//, {easing: 'sineIn'} 
            .to(0.2,{ position: v3(resultRollbg.position.x, destY-40 )})
            .call(()=>{ 
                if (i == 2) { 
                    this.playEffect("stop"); 
                } 
            }) 
            //.to(0.05, {y: destY})//, {easing: 'sineOut'} 
            .to(0.05, { position: v3(resultRollbg.position.x, destY)})//, {easing: 'sineOut'} 
            .start(); 
    }

    hotRolls (i: any) {
    }

    rollEnds (i: any) {
        if(i == 0) { 
            //ScenceManager.Instance().getGameComponent().onGameEnd(); 
            this.node.parent.getComponent(GoldTigerGameSence).onGameEnd()
        } 
        if(i > 2) { 
            this.delayShowPrizes(300); 
            return; 
        } 
        let isAppearScatter = 0; 
        let isAppearBonus = 0; 
        let appearFisherIndex = 0; 
        log("rollEnds i = " + i + ", this.rollBG[i].y = " + this.rollBG[i].position.y + ", this.resultRollBg[i].y = " + this.resultRollBg[i].position.y); 
        let resultRollbg = this.resultRollBg[i] 
        let destY = 0; 
        for (let j = 5; j >= 3; j--) 
        { 
            this.resultItem[i][j].setValue(this.tempValue[i][j], this.itemSpines, this.itemSpriteFrames, true); 
        } 
        var downTime = 1.0;//0.2 
        var upTime = 0.3;//0.075 
        tween(resultRollbg) 
            .call(()=>{ 
                if (i + 1 <= 2) { 
                    this.rollBgisStop[i + 1] = true; 
                } 
            }) 
            .to(downTime, {position: v3(resultRollbg.position.x, destY-100) }, {easing: 'sineOut'})//, {easing: 'sineIn'}this.isFast ? 'expoOut' :  
            .call(()=>{ 
                this.playEffect("stop"); 
            }) 
            .to(upTime, {position: v3(resultRollbg.position.x, destY)}, {easing: 'sineOut'}) 
            .call(()=>{ 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                this.rollBgisStop[i] = false; 
                if (i == 2) { 
                    this.rollEnds(i + 1); 
                } 
            }) 
            .start(); 
        let rollbg = this.rollBG[i] 
        let dest = -1830; 
        tween(rollbg) 
            .to(downTime, {position: v3(rollbg.position.x, dest)}, {easing: 'sineOut'}) 
            .delay(0.5) 
            .call(()=>{ 
                this.rollBG[i].active = true; 
                this.rollBG[i].position = v3(this.rollBG[i].position.x,1830); 
            }) 
            .start(); 
    }

    showAllIconAni () {
       // let scoreNodePos = ScenceManager.Instance().getGameComponent().getSocreNodeWorldPos(); 
       let scoreNodePos = this.node.parent.getComponent(GoldTigerGameSence).getSocreNodeWorldPos();
        this.tigerTimesSpriteNode.active = true; 
        //this.tigerTimesSpriteNode.x = -460;
        this.tigerTimesSpriteNode.position = v3(-460 ,this.tigerTimesSpriteNode.position.y) ; 
        this.tigerTimesSpriteNode.scale = v3(1,1,1); 
        tween(this.tigerTimesSpriteNode) 
            .sequence( 
                // tween().by(0.05, {y: -3}), 
                // tween().by(0.05, {y: 6}), 
                // tween().by(0.05, {y: -3}), 
                tween().by(0.05, {position:v3(this.tigerTimesSpriteNode.position.x,-3)}), 
                tween().by(0.05, {position:v3(this.tigerTimesSpriteNode.position.x,6)}), 
                tween().by(0.05, {position:v3(this.tigerTimesSpriteNode.position.x,-3)}), 
                
            ) 
            .repeat(4) 
            //.by(0.25, {x: -80})
            .by(0.25, {position : v3(-80,this.tigerTimesSpriteNode.position.y)}) 
            .to(0.2, {scale: v3(1.5,1.5,1.5)}) 
            .delay(0.5) 
            .call(()=>{ 
                let flyNode = instantiate(this.tigerTimesSpriteNode); 
                flyNode.position = this.tigerTimesSpriteNode.position; 
                flyNode.parent = this.node; 
                this.tigerTimesSpriteNode.active = false; 
                tween(flyNode) 
                    .parallel( 
                        
                        tween().to(0.75, {position:scoreNodePos }, {easing: 'sineOut'}), 
                        tween().to(0.75, {scale:v3(2,2,2) }) 
                    ) 
                    //.to(0.5, {opacity: 0}) 
                    .start(); 
                tween(flyNode.getComponent(UIOpacity))
                    .delay(0.75)
                    .to(.5, { opacity: 0 })
                    .start()
            }) 
            .start(); 
        this.allLargetIcon.active = true; 
        this.allLargetIconJS.addCount(); 
        this.allLargetIconJS.setValue(this.scatterItemType, this.itemSpines, this.itemSpriteFrames, true); 
        this.allLargetIconJS.showLightAni(true); 
    }

    delayShowPrizes (delayTime: any, isSpecial: any = null) {
        this.stopEffect("wallet_counting_above"); 
        let extraDelayTime = this._rollResultData.m_lottery_size ? 0.8 : 0.3; 
        let wildFlyTime = this.curWildCount > 0 ? this.curWildCount * 0.1 + 0.8 : 0; 
        if (this.isAll) { 
            extraDelayTime += 2.3; 
        } 
        tween(this.node) 
            .delay(delayTime/1000) 
            .call(()=>{ 
                if (!(this.isBonus && this.scatterRoundCount > 0)) { 
                    this.showAppearAni(); 
                } 
            }) 
            .delay(0.1 + wildFlyTime) 
            .call(()=>{ 
                if (this._rollResultData.m_lottery_size > 0) { 
                    this.itemMask.active = true; 
                    this.resetLineAni(); 
                    this.beforeShowPrize(); 
                } 
                if (isSpecial) { 
                    this.showTigerAniByState(GoldTigerGameProtocol.STATE_ENTER_SCATTER_WIN); 
                } 
                if (this.isAll) { 
                    this.showAllIconAni(); 
                } 
                this.showPrizes(); 
            }) 
            .delay(extraDelayTime) 
            .call(()=>{ 
                this.bGameEnd = true; 
                this.allLargetIcon.active = false; 
                this.showItemTimesDetail(true); 
                // ScenceManager.Instance().getGameComponent().showGameWinScore(); 
                // ScenceManager.Instance().getGameComponent().showGameEnd(); 
                this.node.parent.getComponent(GoldTigerGameSence).showGameWinScore();
                this.node.parent.getComponent(GoldTigerGameSence).showGameEnd();
            }) 
            .start() 
    }

    resetLineAni () {
        for (let i = 0; i < 5; i++) { 
            this.lineAnis[i].active = false; 
            this.leftLineNodes[i].active = false; 
            this.rightLineNodes[i].active = false; 
            this.lineScoreNodes[i].active = false; 
        } 
    }

    showExitScatter () {
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        tween(this.node) 
            .to(0.5, {scale:v3(1,1,1)}) 
            .call(()=>{ 
                this.showTigerAniByState(GoldTigerGameProtocol.STATE_ENTER_SCATTER_WIN_EXIT); 
            }) 
            .start(); 
    }

    showEnterScatter () {
        this.playEffect("bonusPanelRoll"); 
        log("  showEnterScatter this.isBonus = "+this.isBonus)
        log("  showEnterScatter this.scatterRoundCount = "+this.scatterRoundCount)
        //this.node.stopAllActions(); 
        //Tween.stopAllByTarget(this.node)
        tween(this.node)
        .to(0.5, { scale: v3(0.95, .95, .95) })
        .delay(0.5)
        .call(() => {
            this.showEnterScatterResult(this.isBonus && this.scatterRoundCount > 0);
        })
        .start();
        this.showTigerAniByState(GoldTigerGameProtocol.STATE_ENTER_SCATTER); 
    }

    showEnterScatterResult (isSuccess: any) {
        if (isSuccess) { 
            this.showEnterScatterSuccess(); 
        } else { 
            this.showEnterScatterFail(); 
        } 
    }
    public scatterItem :Node= null
    showEnterScatterSuccess () {
        this.node.parent.getComponent(GoldTigerGameSence).playBGM("bgm_mg_b", true); 
       // ScenceManager.Instance().getGameComponent().playBGM("bgm_mg_b", true); 
        let tigerWorldPos = this.node.getComponent(UITransform).convertToWorldSpaceAR(this.topTigerNode.position); 
        let tigerNodePos = this.slotBgNode.getComponent(UITransform).convertToNodeSpaceAR(tigerWorldPos); 
        this.slotBgParticleNode.active = true; 
        this.playEffect("hongbaoAppear"); 
        this.slotBgScatterRedPackageAni.node.active = true; 
        this.slotBgScatterRedPackageAni.node.position = v3(-20,this.slotBgScatterRedPackageAni.node.position.y)

       // this.slotBgScatterRedPackageAni.node.x = -20; 
        this.slotBgScatterRedPackageAni.setToSetupPose(); 
        this.slotBgScatterRedPackageAni.setAnimation(0, "hongbao", false); 
        this.slotBgScatterRedPackageAni.setCompleteListener((event)=>{ 
            if (event.animation.name == "hongbao") { 
                this.slotBgScatterRedPackageAni.setToSetupPose(); 
               // this.slotBgScatterRedPackageAni.node.x = -480; 
                this.slotBgScatterRedPackageAni.node.position = v3(-480, this.slotBgScatterRedPackageAni.node.position.y)
                this.slotBgScatterRedPackageAni.setAnimation(0, "hongbao2", false); 
                this.slotBgScatterRedPackageAni.setCompleteListener((event)=>{ 
                    this.slotBgScatterRedPackageAni.setCompleteListener(null); 
                    this.slotBgScatterRedPackageAni.node.active = false; 
                    this.slotBgTigerLightNode.active = true; 
                }); 
            } 
        }); 
        tween(this.slotBgScatterRedPackageAni.node) 
            .delay(1.6) 
            .call(()=>{ 
                this.playEffect("bonusItemAppear"); 
                this.scatterItem = instantiate(this.itemClone); 
                this.scatterItem.active = true; 
                this.scatterItem.parent = this.slotBgNode; 
                this.scatterItem.position = v3(tigerNodePos.x, tigerNodePos.y + 260,tigerNodePos.z); 
                this.scatterItem.getComponent(GoldTigerItem).setValue(this.scatterItemType, this.itemSpines, this.itemSpriteFrames, true); 
                tween(this.scatterItem.getComponent(UIOpacity))
                    .delay(1.5) 
                    .to(0.2, {opacity: 0})
                    .start()
                tween(this.scatterItem) 
                    // .by(0.1, {y: 40}) 
                    // .by(0.3, {y: -180}) 
                    .by(0.1, {position:v3(this.scatterItem.position.x,40)}) 
                    .by(0.3, {position:v3(this.scatterItem.position.x,-180)}) 
                    .delay(1.5) 
                    .parallel( 
                      //  tween().to(0.2, {opacity: 0}), 
                        tween().by(0.01, {position:v3(this.scatterItem.position.x,this.scatterItem.position.y)}) ,
                        tween().call(()=>{ 
                            this.playEffect("bonusPanelAppear"); 
                            this.slotBgScatterNode.active = true; 
                         //   this.slotBgScatterNode.getPosition().x = -50; 
                            this.slotBgScatterNode.position = v3(-50,this.slotBgScatterNode.position.y); 
                            this.slotBgScatterAni.setToSetupPose(); 
                            this.slotBgScatterAni.setAnimation(0, "kuang_dian", false); 
                            this.slotBgScatterAni.setCompleteListener((event)=>{ 
                                if (event.animation.name == "kuang_dian") { 
                                  //  this.slotBgScatterNode.getPosition().x = 0; 
                                    this.slotBgScatterNode.position = v3(0,this.slotBgScatterNode.position.y); 
                                    this.slotBgScatterAni.setToSetupPose(); 
                                    this.slotBgScatterAni.setAnimation(0, "kuang_glow2", false); 
                                    this.slotBgCoinRainNode.active = true; 
                                    this.showScatterPanel(); 
                                    this.slotBgScatterAni.setCompleteListener((event)=>{ 
                                        this.slotBgScatterRedPackageAni.setCompleteListener(null); 
                                        this.slotBgScatterAni.node.active = false; 
                                    }); 
                                } 
                            }); 
                        }) 
                    ) 
                    .call(()=>{ 
                        this.tigerTimesSpriteNode = this.node.getChildByName("tigerTimesSprite"); 
                        this.tigerTimesSpriteNode.active = true; 
                      //  this.tigerTimesSpriteNode.x = -460; 
                        this.tigerTimesSpriteNode.position = v3(-460 ,this.tigerTimesSpriteNode.position.y)
                        this.tigerTimesSpriteNode.scale = v3(1,1,1); 
                        tween(this.tigerTimesSpriteNode) 
                            .delay(1.5) 
                            .by(0.2, { position:v3(30,this.tigerTimesSpriteNode.position.y)}) 
                            .start(); 
                        this.showTigerAniByState(GoldTigerGameProtocol.STATE_ENTER_SCATTER_SUCCESS); 
                    }) 
                    .removeSelf() 
                    .start(); 
            }) 
            .start(); 
    }

    showEnterScatterFail () {
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        tween(this.node) 
            .call(()=>{ 
                this.rollBgisStop[0] = true; 
                this.showTigerAniByState(GoldTigerGameProtocol.STATE_ENTER_SCATTER_FAIL); 
            }) 
            .to(0.5, {scale:v3(1,1,1)}) 
            .delay(1) 
            .start(); 
    }

    showAppearAni () {
        let tigerWorldPos = this.node.getComponent(UITransform).convertToWorldSpaceAR(this.topTigerNode.position); 
        let tigerNodePos = this.node.getComponent(UITransform).convertToNodeSpaceAR(tigerWorldPos); 
        let endPos = v3(tigerNodePos.x - 175, tigerNodePos.y - 175,tigerNodePos.z) 
        for (let i = 0; i < this.MAX_ROW_NUM; i++) { 
            for (let j = 0; j < this.MAX_ROW_NUM; j++) { 
                if (this.endNodeJS[i][j].getValue() == GoldTigerGameProtocol.WILD_ICON) { 
                    this.resultItem[j][5 - i].showAppearAni(); 
                    let particle = instantiate(this.endNodeJS[i][j].getParticle()); 
                    particle.active = true; 
                    particle.parent = this.node; 
                    var worldPos = this.endNode[i][j].getComponent(UITransform).convertToWorldSpaceAR(particle.position); 
                    particle.position = this.node.getComponent(UITransform).convertToNodeSpaceAR(worldPos); 
                    let startPos = v3(particle.position.x, particle.position.y); 
                    let centerPos = v3((endPos.x - particle.position.x) / 2, (endPos.y - particle.position.y) / 2); 
                    let bezier = [startPos, centerPos, endPos]; 
                    let retT = ExternalFun.bezierTo(particle, .5, startPos, centerPos, endPos)

                    tween(this.node)
                    .delay(this.curWildCount * 0.1) 
                    .call(() => {
                        this.playEffect("appearWild"); 
                        retT.call(() => {
                            tween().delay(this.curWildCount * 0.1) 
                            this.playEffect("wildFlay");
                            log("[tangligen] showAppearAni call")
                            this.showTigerAniByState(GoldTigerGameProtocol.STATE_COLLECT_WILD);
                        })
                        .removeSelf()
                        .start()
                    })
                    .start()
                    // retT.call(() => {
                    //     tween().delay(this.curWildCount * 0.1) 
                    //     this.playEffect("wildFlay");
                    //     log("[tangligen] showAppearAni call")
                    //     this.showTigerAniByState(GoldTigerGameProtocol.STATE_COLLECT_WILD);
                    // })
                    // .removeSelf()
                    // .start()

                    // tween(retT) 
                    // .delay(this.curWildCount * 0.1) 
                    // .call(()=>{ 
                    //     this.playEffect("appearWild"); 
                    //     tween()
                    //     .call(()=>{ 
                    //         this.playEffect("wildFlay"); 
                    //         this.showTigerAniByState(GoldTigerGameProtocol.STATE_COLLECT_WILD); 
                    //     }) 
                    //     .removeSelf() 
                    // }) 
                    // .start(); 

                    // tween(particle) 
                    //     .delay(this.curWildCount * 0.1) 
                    //     .call(()=>{ 
                    //         this.playEffect("appearWild"); 
                    //     }) 
                    //     .bezierTo(0.5, startPos, centerPos, endPos) 
                    //     .call(()=>{ 
                    //         this.playEffect("wildFlay"); 
                    //         this.showTigerAniByState(GoldTigerGameProtocol.STATE_COLLECT_WILD); 
                    //     }) 
                    //     .removeSelf() 
                    //     .start(); 
                } 
            } 
        } 
    }

    showTigerAniByState (state: any) {
        log("showTigerAniByState")
        this.topTigerAni.clearTracks(); 
        this.topTigerAni.setToSetupPose(); 
        if (state == GoldTigerGameProtocol.STATE_IDLE) { 
            log("state == GameProtocol.STATE_IDLE"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_IDLE, true); 
        } else if (state == GoldTigerGameProtocol.STATE_TURN_CARD) { 
            log("state == GameProtocol.STATE_TURN_CARD"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_IDLE_TURN_RED_PACKAGE, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_IDLE_TURN_RED_PACKAGE) { 
                    this.topTigerAni.clearTracks(); 
                    this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_IDLE, true); 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_COLLECT_WILD) { 
            log("state == GameProtocol.TIGER_COLLECT_WILD"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_COLLECT_WILD, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_COLLECT_WILD) { 
                    this.topTigerAni.clearTracks(); 
                    this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_IDLE, true); 
                } 
            }); 
            this.tigerLightAni.node.active = true; 
            this.tigerLightAni.setAnimation(0, GoldTigerGameProtocol.TIGER_COLLECT_WILD_LIGHT_3, false); 
            this.tigerLightAni.setCompleteListener((event)=>{ 
                this.tigerLightAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_COLLECT_WILD_LIGHT_3) { 
                    this.tigerLightAni.node.active = false; 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_NORMAL_WIN1) { 
            log("state == GameProtocol.STATE_NORMAL_WIN1"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_NORMAL_WIN, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_NORMAL_WIN) { 
                    this.showTigerAniByState(GoldTigerGameProtocol.STATE_IDLE); 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_NORMAL_WIN2) { 
            log("state == GameProtocol.STATE_NORMAL_WIN2"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_TURN_HAND, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_TURN_HAND) { 
                    this.showTigerAniByState(GoldTigerGameProtocol.STATE_IDLE); 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_ENTER_SCATTER) { 
            log("state == GameProtocol.STATE_ENTER_SCATTER");             
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_ENTER_SCATTER_START, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_ENTER_SCATTER_START) { 
                    this.topTigerAni.clearTracks(); 
                    this.topTigerAni.setToSetupPose(); 
                    this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_ENTER_SCATTER_IDLE, true); 
                } 
            }); 
        } 
        else if (state == GoldTigerGameProtocol.STATE_ENTER_SCATTER_FAIL) { 
            log("state == GameProtocol.STATE_ENTER_SCATTER_FAIL"); 
            this.playEffect("tanqi"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_ENTER_SCATTER_EXIT, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_ENTER_SCATTER_EXIT) { 
                    this.showTigerAniByState(GoldTigerGameProtocol.STATE_IDLE); 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_ENTER_SCATTER_SUCCESS) { 
            log("state == GameProtocol.STATE_ENTER_SCATTER_SUCCESS"); 
            this.hongBaoLightAni.node.active = false; 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_SCATTER_START, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_SCATTER_START) { 
                    this.topTigerAni.clearTracks(); 
                    this.topTigerAni.setToSetupPose(); 
                    this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_SCATTER_IDLE, true); 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_ENTER_SCATTER_WIN) { 
            log("state == GameProtocol.STATE_ENTER_SCATTER_WIN"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_SCATTER_WIN, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_SCATTER_WIN) { 
                    this.topTigerAni.clearTracks(); 
                    this.topTigerAni.setToSetupPose(); 
                    this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_SCATTER_WIN_IDLE, true); 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_ENTER_SCATTER_WIN_EXIT) { 
            log("state == GameProtocol.STATE_ENTER_SCATTER_WIN_EXIT"); 
            this.hongBaoLightAni.node.active = true; 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_SCATTER_WIN_EXIT, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_SCATTER_WIN_EXIT) { 
                    this.showTigerAniByState(GoldTigerGameProtocol.STATE_IDLE); 
                } 
            }); 
        } else if (state == GoldTigerGameProtocol.STATE_COLLECT_WILD_SUCCESS) { 
            log("state == GameProtocol.STATE_COLLECT_WILD_SUCCESS"); 
        } else if (state == GoldTigerGameProtocol.STATE_DA_HA_QIE) { 
            log("state == GameProtocol.STATE_DA_HA_QIE"); 
            this.playEffect("dahaqie"); 
            this.topTigerAni.setAnimation(0, GoldTigerGameProtocol.TIGER_IDLE_DA_HA_QIE, false); 
            this.topTigerAni.setCompleteListener((event)=>{ 
                this.topTigerAni.setCompleteListener(null) 
                if (event.animation.name == GoldTigerGameProtocol.TIGER_IDLE_DA_HA_QIE) { 
                    this.showTigerAniByState(GoldTigerGameProtocol.STATE_IDLE); 
                } 
            });      
        }  
    }

    showScatterPanel () {
        this.scatterPanelNode.active = true; 
        this.endLayer.active = false; 
        this.itemLayer.active = false; 
        this.isScroll = false; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            this.rollBgIsScroll[i] = false; 
            this.rollBgisStop[i] = false; 
        } 
        this.scatterCurRound = 0; 
        this.startScatterPanelActions(); 
    }

    startScatterPanelActions () {
        if (this.scatterCurRound == this.scatterRoundCount) { 
          //  ScenceManager.Instance().getGameComponent().playBGM("bgm_mg", true); 
            this.node.parent.getComponent(GoldTigerGameSence).playBGM("bgm_mg", true); 
            for (let i = 0; i < this.MAX_COL_NUM; i++) { 
                for (let j = 0; j < this.MAX_ROW_NUM; j++) { 
                    this.scatterResultItemNode[j][i].scale =v3(0.7,0.7,0.7) ; 
                } 
            } 
            this.fraLayer.active = false; 
            this.allLargetIcon.active = false; 
            this.delayShowPrizes(300, true); 
            return; 
        } 
        for (let i = 0; i < this.MAX_COL_NUM; i++) { 
            for (let j = 0; j < this.maxRolItemlLen; j++) { 
                var randValue = this.getRandomValue(3); 
                var targetValue = this.SPECIAL_ICON; 
                if (randValue == 1) 
                    targetValue = this.scatterItemType; 
                else 
                    targetValue = GoldTigerGameProtocol.WILD_ICON; 
                this.scatterRollItem[i][j].setValue(targetValue, this.itemSpines, this.itemSpriteFrames, false); 
                this.scatterResultRollItem[i][j].setValue((j < 6 && j > 2) ? this.SPECIAL_ICON : targetValue, this.itemSpines, this.itemSpriteFrames, false); 
            } 
        } 
        for (let i = 0; i < this.MAX_COL_NUM; i++) { 
            for (let j = 0; j < this.MAX_ROW_NUM; j++) { 
                this.scatterRollItem[i][5 - j].setValue(this.scatterItemValue[this.scatterCurRound][j][i], this.itemSpines, this.itemSpriteFrames, true); 
                this.elementJS[i][5 - j].setValue(this.tempValue[i][5 -j], this.itemSpines, this.itemSpriteFrames, false); 
                this.resultItem[i][5 - j].setValue(this.tempValue[i][5 -j], this.itemSpines, this.itemSpriteFrames, true); 
            } 
            let rollbg = this.resultRollBg[i]; 
          //  rollbg.getPosition().y = 0; 
            rollbg.position = v3( rollbg.position.x,0)
            //rollbg.stopAllActions(); 
            Tween.stopAllByTarget(rollbg)
          //  this.rollBG[i].getPosition().y = rollbg.getPosition().y + rollbg.getComponent(UITransform).height; 
            let rollbgy = rollbg.position.y + rollbg.getComponent(UITransform).height
            this.rollBG[i].position = v3( this.rollBG[i].position.x,rollbgy)
        } 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            let rollbg = this.scatterResultRollBg[i]; 
            rollbg.active = true; 
           // rollbg.getPosition().y = 0; 
            //rollbg.stopAllActions(); 
            rollbg.position = v3( rollbg.position.x,0)
            Tween.stopAllByTarget(rollbg)
            //this.scatterRollBg[i].stopAllActions(); 
            Tween.stopAllByTarget(this.scatterRollBg[i])
           // this.scatterRollBg[i].getPosition().y = rollbg.position.y + rollbg.getComponent(UITransform).height; 
            let rollbyY1 = rollbg.position.y + rollbg.getComponent(UITransform).height
            this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x,rollbyY1 )
            tween(rollbg) 
                .delay(0.1 * i) 
                .to(0.75, {position:v3(rollbg.position.x,-1830 ,rollbg.position.z) }) 
                .call(()=>{ 
                   // rollbg.getPosition().y = 1830; 
                    rollbg.position = v3(rollbg.position.x,1830)
                    for (let i = 0; i < this.MAX_COL_NUM; i++) { 
                        for (let j = 0; j < this.MAX_ROW_NUM; j++) { 
                            this.scatterResultRollItem[i][5 - j].setValue(this.scatterItemValue[this.scatterCurRound][j][i], this.itemSpines, this.itemSpriteFrames, true); 
                        } 
                    } 
                }) 
                .to(1.5, {position:v3(rollbg.position.x,-1830 ,rollbg.position.z)}) 
                .call(()=>{ 
                    //rollbg.getPosition().y = 1830; 
                    rollbg.position = v3(rollbg.position.x ,1830)
                }) 
                .to(0.75, {position:v3(rollbg.position.x,0 ,rollbg.position.z)}) 
                .delay(0.1) 
                .call(()=>{ 
                    if (i == 2) { 
                        for (let i = 0; i < this.MAX_COL_NUM; i++) { 
                            for (let j = 0; j < this.MAX_ROW_NUM; j++) { 
                                this.scatterResultItem[j][i].setValue(this.scatterItemValue[this.scatterCurRound][j][i], this.itemSpines, this.itemSpriteFrames, true); 
                                if (this.scatterResultItem[j][i].getValue() >= 0 && this.scatterResultItem[j][i].getValue() < GoldTigerGameProtocol.WILD_ICON) { 
                                    tween(this.scatterResultItemNode[j][i]) 
                                        .to(0.5, {scale:v3( 0.8, 0.8, 0.8)}) 
                                        .start(); 
                                } 
                            } 
                        } 
                        this.fraLayer.active = true; 
                        this.playEffect("winType_" + this.scatterCurRound); 
                    } 
                    log("showScatterPanel rollbg.y = " + rollbg.getPosition().y); 
                }) 
                .delay(1) 
                .call(()=>{ 
                    if (i == 2) { 
                        this.scatterCurRound++; 
                        this.startScatterPanelActions(); 
                    } 
                }) 
                .start(); 
            tween(this.scatterRollBg[i]) 
                .delay(0.1 * i) 
                .to(1.5, {position:v3(rollbg.position.x,-1830,rollbg.position.z)}) 
                .call(()=>{ 
                   // this.scatterRollBg[i].getPosition().y = 1830; 
                    this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x,1830)
                }) 
                .to(1.5, {position:v3(rollbg.position.x,-1830 ,rollbg.position.z)}) 
                .call(()=>{ 
                    //this.scatterRollBg[i].getPosition().y = 1830; 
                    this.scatterRollBg[i].position = v3(this.scatterRollBg[i].position.x,1830)
                }) 
                .delay(0.1) 
                .call(()=>{ 
                    log("showScatterPanel this.scatterRollBg[i].y = " + this.scatterRollBg[i].position.y); 
                }) 
                .start(); 
        } 
    }

    showItemTimesDetail (isShow: any) {
        this.timesDetailMask.active = isShow; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.detailItem[j][i].hideDetailBg(); 
            } 
        } 
    }

    beforeShowPrize () {
        this.endLayer.active = true; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.resultNode[i][5 - j].active = this.endNodeJS[j][i].getCount() == 0; 
                this.endNode[j][i].active = this.endNodeJS[j][i].getCount() > 0; 
                this.endNodeJS[j][i].showNormal(); 
            } 
        } 
        this.fraLayer.active = false; 
    }

    showPrizes () {
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.endNodeJS[j][i].showLightAni(false); 
            } 
        } 
        for (let i = 0; i < this._lineCount; i++) { 
            let lineID = this._lineID[i]; 
            this.lineAnis[lineID].active = true; 
            this.leftLineNodes[lineID].active = true; 
            this.rightLineNodes[lineID].active = true; 
            this.lineScoreNodes[lineID].active = false; 
            this.lineScoreLabels[lineID].string = GameTool.formatString2Score(this._lineTimes[i] * this.node.parent.getComponent(GoldTigerGameSence).getSingleLineBet()); 
        } 
        if (this.maxIconType >= 0) { 
            this.playEffect("winType_" + this.maxIconType); 
            this.maxIconType = -1; 
        } 
        tween(this.node) 
            .delay(2.0) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.1) 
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
        for(let k = 0; k < count; ++k) { 
            let idx = lineArr[k]; 
            let i = idx % 10; 
            let j = Math.floor(idx/10); 
            this.endNodeJS[j][i].showLightAni(false); 
        } 
        for (let i = 0; i < 5; i++) { 
            let isShow = i == lineID; 
            this.lineAnis[i].active = isShow; 
            this.leftLineNodes[i].active = isShow; 
            this.rightLineNodes[i].active = isShow; 
            this.lineScoreNodes[i].active = isShow; 
        } 
        this.playEffect("lineLight"); 
        tween(this.node) 
            .delay(2.0) 
            .call(()=>{ 
                this.resetItemsShow(); 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                this.showLines(iIndex+1); 
            }) 
            .start(); 
    }
    public _singleLineBet = null
    setItemDatas (itemData: any) {
        //this._singleLineBet = ScenceManager.Instance().getGameComponent().getSingleLineBet(); 
        this.node.parent.getComponent(GoldTigerGameSence).getSingleLineBet(); 
        for(let i = 0; i < this.MAX_ROW_NUM; ++i) { 
            for(let j = 0; j < this.MAX_COL_NUM; ++j) { 
                this.tempValue[j][5 - i] = itemData[i][j]; 
            } 
        } 
       log(itemData); 
    }

    public scatterItemType = null
    public isBonus = null
    public winScore = null
    setRollDatas (msg: any, bSpecialGame: any = null) {
        this._rollResultData = msg; 
        this.setItemDatas(msg.m_desk_data); 
        for(let r = 0; r < 9; r++) { 
            this.scatterItemValue[r] = []; 
            for(let i = 0; i < this.MAX_ROW_NUM; ++i) { 
                this.scatterItemValue[r][i] = []; 
                for(let j = 0; j < this.MAX_COL_NUM; ++j) { 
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

    analyzeLinesData () {
        this.resetItemCounts(); 
        let maxIconType = this._lineIcon[0]; 
        for(let i = 0; i < this._lineCount; ++i) { 
            let lineID = this._lineID[i]; 
            let lineArr = this.linesArr[lineID]; 
            let iconType = this._lineIcon[i]; 
            if (iconType > maxIconType) 
                maxIconType = iconType; 
            for(let j = 0; j < this._lineSize[i]; ++j) { 
                let idx = lineArr[j]; 
                let x = idx % 10; 
                let y = Math.floor(idx / 10); 
                this.resultItem[x][5 - y].addCount(); 
            } 
        } 
        this.maxIconType = this._lineCount > 0 ? maxIconType : -1; 
    }

    doOthersWithResultData () {
        let data = this._rollResultData.m_desk_data; 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                if (data[j][i] == GoldTigerGameProtocol.WILD_ICON) { 
                    this.curWildCount++; 
                } 
                this.endNodeJS[j][i].setValue(data[j][i], this.itemSpines, this.itemSpriteFrames, true); 
                this.detailItem[j][i].setValue(data[j][i], this.itemSpines, this.itemSpriteFrames, true, true); 
            } 
        } 
        for(let i = 0; i < this.MAX_COL_NUM; ++i) { 
            for(let j = 0; j < this.MAX_ROW_NUM; ++j) { 
                this.endNodeJS[j][i].setCount(this.resultItem[i][5 - j].getCount()); 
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
        // ScenceManager.Instance().getGameComponent().playEffect(effName, isloop, volume, needStop); 
        this.node.parent.getComponent(GoldTigerGameSence).playEffect(effName, isloop, volume, needStop)
    }

    stopEffect (effName: any) {
         //ScenceManager.Instance().getGameComponent().stopEffect(effName); 
         this.node.parent.getComponent(GoldTigerGameSence).stopEffect(effName)
    }

    pauseEffect (effName: any) {
         //ScenceManager.Instance().getGameComponent().pauseEffect(effName); 
         this.node.parent.getComponent(GoldTigerGameSence).pauseEffect(effName)
    }

    resumeEffect (effName: any) {
        // ScenceManager.Instance().getGameComponent().resumeEffect(effName); 
        this.node.parent.getComponent(GoldTigerGameSence).resumeEffect(effName)
    }

    isPlaying (effName: any) {
        // return ScenceManager.Instance().getGameComponent().isPlaying(effName); 
         return true
    }
    public curStopTime = null
    update (dt: any) {
        if (!this.isScroll) 
            return; 
        for (let i = 0; i < GoldTigerGameProtocol.MAX_COL_NUM; i++) 
        { 
            if (this.rollBgIsScroll[i]) { 
                var interval = GoldTigerGameProtocol.ROLL_NORMAL_SPEED;//GameProtocol.ROLL_NORMAL_SPEED; 
                let posY = this.rollBG[i].position.y - dt * interval; 
                this.rollBG[i].position = v3(this.rollBG[i].position.x,posY)
                let posY1 = this.resultRollBg[i].position.y - dt * interval; 
                this.resultRollBg[i].position = v3(this.resultRollBg[i].position.x, posY1);
                if (this.rollBG[i].position.y <= -1830) { 
                   // this.rollBG[i].getPosition().y = this.resultRollBg[i].getPosition().y + this.rollBG[i].getComponent(UITransform).height; 
                   let rollBgY = this.resultRollBg[i].position.y + this.rollBG[i].getComponent(UITransform).height; 
                   this.rollBG[i].position = v3(this.rollBG[i].position.x,rollBgY)
                } 
                if (this.resultRollBg[i].position.y <= -1830) { 
                    //this.resultRollBg[i].getPosition().y = this.rollBG[i].getPosition().y + this.resultRollBg[i].getComponent(UITransform).height; 
                    let rollBgy1 = this.rollBG[i].position.y + this.resultRollBg[i].getComponent(UITransform).height; 
                    this.resultRollBg[i].position = v3(this.resultRollBg[i].position.x,rollBgy1)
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

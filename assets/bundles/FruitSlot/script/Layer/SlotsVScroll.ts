
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ELE_COUNT, EventConst, Game_Goods, SLOT_COL_COUNT, WindowConst } from "../Config/SlotsCMD_GAME";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GameEventManager } from "../DataManager/SlotsGameEventManager";
import { GameDataManager } from "../DataManager/SlotsGameDataManager";
import { Component, _decorator, assetManager, instantiate,Node, v2, v3, Sprite, sp, tween, log, Tween, Label } from "cc";

const {ccclass, property} = _decorator;

let fruitHeight = 155;
@ccclass("SlotsVScroll")
export default class SlotsVScroll extends Component {

    @property(Node)
    content: Node = null;
    @property(Node)
    aniNode: Node = null;

    @property(Node)
    fruitItem: Node = null;
    @property(Node)
    aniItem: Node = null;

    public mElSpData = [];

    private mFlagIdx = 0;
    private mAniDatas = [];
    private mSpPoints = [];
    private mTempData = [];

    start () {
        this.mElSpData = [];

        this.mAniDatas = [];
        this.mSpPoints = [];
        this.mTempData = [];

        let tempData = [];
        for (let i=0; i< ELE_COUNT; i++)
        {
            tempData[i] = i+1;
        }

        // 打乱数据
        let data = [];
        while(tempData.length > 0)
        {
            let nCount = tempData.length;
            let nIndex =  Math.floor(Math.random()*nCount);
            if (nIndex >= nCount)
            {
                nIndex = nCount-1;
            }
            data.push(tempData[nIndex]);
            tempData.splice(nIndex, 1);
        }

        // 摆放水果
        let bundle = assetManager.getBundle('FruitSlot');
        for (let i=0; i< ELE_COUNT; i++)
        {
            let pItem = instantiate(this.fruitItem);
            pItem.active = true;
            let nId = data[i];
            let spName = `slot_el_${nId}`;
            let pFrame = ExternalFun.getSingleSpriteFrame1("fruit/"+spName, bundle);
            pItem.getChildByName("sp").getComponent(Sprite).spriteFrame = pFrame;
            let pos = v3(0, fruitHeight/2+i*fruitHeight,0);
            // pItem.getChildByName("lb").getComponent(Label).string = i+"";
            pItem.setPosition(pos);
            // pItem.name = `fruit${i}`
            this.content.addChild(pItem);
            // log("[mSpPoints] i", i)
            // log("[mSpPoints] posY", pos.y);
            this.mSpPoints[i] = pos;

            this.mElSpData[i] = {
                pNode: pItem,
                pData: data[i],
            }
        }

        for (let i=3; i< ELE_COUNT; i++)
        {
            this.mElSpData[i].pNode.active = false;
        }
    }

    setFlagIndex(idx:number)
    {
        this.mFlagIdx = idx;
    }

    SlotCleanAni()
    {
        let count = this.mAniDatas.length;
        log("[SlotCleanAni] count", count)
        for (let i=0; i< count; i++)
        {
            this.mAniDatas[i].pAniNode.removeFromParent();
            this.mAniDatas[i].pSpNode.active = true;
        }
        this.mAniDatas = [];
    }

    //重新设置一排的元素 可相同
    resetVEles(data:Array<number>)
    {
        let tempData = [];
        for (let i=0; i< ELE_COUNT; i++)
        {
            tempData[i] = i+1;
        }

        // 打乱数据
        let tRandData = [];
        while(tempData.length > 0)
        {
            let nCount = tempData.length;
            let nIndex =  Math.floor(Math.random()*nCount);
            if (nIndex >= nCount)
            {
                nIndex = nCount-1;
            }
            tRandData.push(tempData[nIndex]);
            tempData.splice(nIndex, 1);
        }

        // 重置水果
        let bundle = assetManager.getBundle('FruitSlot');
        for (let i=0; i< ELE_COUNT; i++)
        {
            let nId = tRandData[i];
            let spName = `slot_el_${nId}`;
            let pFrame = ExternalFun.getSingleSpriteFrame1("fruit/"+spName, bundle);
            this.mElSpData[i].pNode.getChildByName("sp").getComponent(Sprite).spriteFrame = pFrame;
            this.mElSpData[i].pData = tRandData[i];
        }
        let count = data.length;
        let idx = 0;
        for (let n = SLOT_COL_COUNT; n < count+SLOT_COL_COUNT; n++)
        {
            let nId = data[idx];
            let spName = `slot_el_${nId}`;
            let pFrame = ExternalFun.getSingleSpriteFrame1("fruit/"+spName, bundle);
            this.mElSpData[n].pNode.getChildByName("sp").getComponent(Sprite).spriteFrame = pFrame;
            this.mElSpData[n].pData = data[idx];
            idx = idx + 1;
        }
    }

    playAni(idx:number)
    {
        let eleSp = this.mElSpData[idx].pNode;
        let eleFlag = this.mElSpData[idx].pData;

        // 设置动画父节点
        let contentPos = this.content.getPosition();
        this.aniNode.setPosition(contentPos);

        let aniName = String(1000+idx);
        if (this.aniNode.getChildByName(aniName) == null)
        {
            eleSp.active = false;
            let pos = eleSp.getPosition();
            let ani = instantiate(this.aniItem);
            ani.active = true;
            ani.position = pos;
            this.aniNode.addChild(ani);
            ani.getComponent(sp.Skeleton).setAnimation(0, "" + eleFlag, true);
            ani.name = aniName;
            this.mAniDatas.push({
                pAniNode: ani,
                pSpNode: eleSp,
            });  
        }  
    }

    playScatter(tPs:Array<any>)
    {
        // 设置动画父节点
        let contentPos = this.content.getPosition();
        this.aniNode.setPosition(contentPos);

        for (let i=0; i< SLOT_COL_COUNT; i++)
        {   
            let eleSp = this.mElSpData[i].pNode;
            let eleFlag = this.mElSpData[i].pData;

            if (eleFlag == Game_Goods.ELE_FLAG_SCATTER)
            {
                tPs.push({
                    pFlagIdx: this.mFlagIdx,
                    pIndex: i,
                })
            }
            let aniName = String(1000+i);
            if (this.aniNode.getChildByName(aniName) == null && eleFlag == Game_Goods.ELE_FLAG_SCATTER)
            {
                eleSp.active = false;
                let pos = eleSp.getPosition();
                let ani = instantiate(this.aniItem);
                ani.active = true;
                ani.position = pos;
                this.aniNode.addChild(ani);
                ani.getComponent(sp.Skeleton).setAnimation(0, "" + eleFlag, true);
                ani.name = aniName;
                this.mAniDatas.push({
                    pAniNode: ani,
                    pSpNode: eleSp,
                });
            }
        }
    }

    playBonus()
    {
        // 设置动画父节点
        let contentPos = this.content.getPosition();
        this.aniNode.setPosition(contentPos);

        for (let i=0; i< SLOT_COL_COUNT; i++)
        {
            let eleSp = this.mElSpData[i].pNode;
            let eleFlag = this.mElSpData[i].pData;

            let aniName = String(1000+i);
            if (this.aniNode.getChildByName(aniName) == null && eleFlag == Game_Goods.ELE_FLAG_BONUS)
            {
                eleSp.active = false;
                let pos = eleSp.getPosition();
                let ani = instantiate(this.aniItem);
                ani.active = true;
                ani.position = pos;
                this.aniNode.addChild(ani);
                ani.getComponent(sp.Skeleton).setAnimation(0, "" + eleFlag, true);
                ani.name = aniName;
                this.mAniDatas.push({
                    pAniNode: ani,
                    pSpNode: eleSp,
                }); 
            }
        }
    }

    playJackport()
    {
        // 设置动画父节点
        let contentPos = this.content.getPosition();
        this.aniNode.setPosition(contentPos);

        for (let i=0; i< SLOT_COL_COUNT; i++)
        {
            let eleSp = this.mElSpData[i].pNode;
            let eleFlag = this.mElSpData[i].pData;
            let aniName = String(1000+i);
            if (this.aniNode.getChildByName(aniName) == null && eleFlag == Game_Goods.ELE_FLAG_JACKPOT)
            {
                eleSp.active = false;
                let pos = eleSp.getPosition();
                let ani = instantiate(this.aniItem);
                ani.active = true;
                ani.position = pos;
                this.aniNode.addChild(ani);
                ani.getComponent(sp.Skeleton).setAnimation(0, "" + eleFlag, true);
                ani.name = aniName;
                this.mAniDatas.push({
                    pAniNode: ani,
                    pSpNode: eleSp,
                });  
            }
        }
    }

    startSlot(data, times, moveCount, moveTimes, idxRow)
    {
        // log("[startSlot] start moveCount", moveCount)
        // log("[startSlot] start times", times)
        // log("[startSlot] start moveTimes", moveTimes)
        this.aniNode.active = true;
        times = times + 1
        for (let i=0; i<ELE_COUNT; i++)
        {
            this.mElSpData[i].pNode.active = true;
        }

        let ation = null;
        if (times == moveTimes)
        {
            // log("[startSlot] start 1")
            this.aniNode.active = true;


            ation = tween(this.content)
            .by(.3, {position:v3(0,-fruitHeight*moveCount)})
            .by(.1, {position:v3(0,-fruitHeight/2)})
            .by(.2, {position:v3(0,fruitHeight/2)})

            tween(this.node)
            .delay(.2)
            .call(()=>{
                GameDataManager.playEffect(WindowConst.SOUND_SLOT_SCROLL_STOP);
                for (let i=0; i<moveCount; i++)
                {
                    this.mElSpData[i].pNode.active = false;
                }
                for (let i=moveCount+3; i<ELE_COUNT; i++)
                {
                    this.mElSpData[i].pNode.active = false;
                }

            })
            .start()

        } else {
            ation = tween(this.content)
            .by(0.07, {position:v3(0, -fruitHeight*moveCount)})
        }
        tween(this.content)
        .sequence(ation)
        .call(()=>{
            for (let i=0; i< moveCount; i++)
            {
                this.mTempData[i] = {
                    pNode: this.mElSpData[i].pNode,
                    pData: this.mElSpData[i].pData,
                }
            }
            for (var i = moveCount; i<ELE_COUNT; i++)
            {
                this.mElSpData[i-moveCount] = {
                    pNode: this.mElSpData[i].pNode,
                    pData: this.mElSpData[i].pData,
                }
            }
            let nodePos = this.content.getPosition();
            let idx = moveCount-1;
            for (let i1 = ELE_COUNT-1; i1 >= ELE_COUNT-moveCount; i1--)
            {
                // log("[startSlot] call Back idx", idx)
                this.mElSpData[i1] = {
                    pNode: this.mTempData[idx].pNode,
                    pData: this.mTempData[idx].pData,
                }
                this.mElSpData[i1]['pNode'] = this.mTempData[idx].pNode;
                this.mElSpData[i1]['pData'] = this.mTempData[idx].pData;
                idx = idx - 1;
                this.mElSpData[i1].pNode.setPosition(v3(0, -1*nodePos.y+this.mSpPoints[i1].y-fruitHeight*1.5));
            }
            // return
            if (times < moveTimes)
            {
                if (times == moveTimes - 1)
                {
                    this.resetVEles(data);
                }
                this.startSlot(data, times, moveCount, moveTimes, idxRow)
            }else {
                tween(this.content).stop()
                Tween.stopAllByTarget(this.content);
                
                for (let i = 3; i < ELE_COUNT; i++)
                {
                    this.mElSpData[i].pNode.active = false;
                }

                GameEventManager.instance.postMsg(EventConst.CALC_RESULT, this.mFlagIdx);
            }
        })
        .start()
    }

    //ELE_COUNT+9
    startSlot2(onceTime:number, stoptime:number, moveCount:number, data, up:boolean)
    {
        for (let i = 3; i < ELE_COUNT; i++)
        {
            this.mElSpData[i].pNode.active = true;
        }
        log("sequence 5555555");
        tween(this.content)
        .by(onceTime, {position:v3(0,-fruitHeight*moveCount)})
        .call(()=>{
            for (let i=0; i< moveCount; i++)
                {
                    this.mTempData[i] = {
                        pNode: this.mElSpData[i].pNode,
                        pData: this.mElSpData[i].pData,
                    }
                }
                for (let i = moveCount; i<ELE_COUNT; i++)
                {
                    this.mElSpData[i-moveCount] = {
                        pNode: this.mElSpData[i].pNode,
                        pData: this.mElSpData[i].pData,
                    }
                }
    
                let nodePos = this.content.getPosition();
                let idx = moveCount-1;
                for (let i = ELE_COUNT-1; i >= ELE_COUNT-moveCount; i--)
                {
                    this.mElSpData[i] = {
                        pNode: this.mTempData[idx].pNode,
                        pData: this.mTempData[idx].pData,
                    }
                    idx = idx - 1;
                    this.mElSpData[i].pNode.setPosition(v2(0, -nodePos.y+this.mSpPoints[i].y));
                }
    
                if (up == true)
                {
                    onceTime = onceTime - 0.01;
                    if (""+ onceTime == "0.1")
                    {
                        if (data != null)
                        {
                            this.resetVEles(data);
                        }
                        up = ! up;
                    }
                    this.startSlot2(onceTime,stoptime,moveCount,data,up);
                } else {
                    onceTime = onceTime + 0.1;
                    if ("" + onceTime != ""+ stoptime)
                    {
                        this.startSlot2(onceTime,stoptime,moveCount,data,up);
                    } else {
                        tween(this.content).stop()
                        for (let i = 3; i < ELE_COUNT; i++)
                        {
                            this.mElSpData[i].pNode.active = false;
                        }
    
                        GameEventManager.instance.postMsg(EventConst.CALC_RESULT, this.mFlagIdx);
                    } 
                }    
        })
        .start()
    }

    stopElesAction()
    {
        for (let i=0; i < ELE_COUNT; i++)
        {
            tween(this.mElSpData[i].pNode).stop();
            Tween.stopAllByTarget(this.mElSpData[i].pNode)
            this.mElSpData[i].pNode.angle = 0;
            this.mElSpData[i].pNode.scale = v3(1.0,1.0,1.0)
        }
    }

}

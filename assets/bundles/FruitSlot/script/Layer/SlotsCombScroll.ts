
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Component, Prefab, _decorator, instantiate,Node, log, v3 } from "cc";
import { SLOT_COL_COUNT, SLOT_ROW_COUNT } from "../Config/SlotsCMD_GAME";
import { Logic } from "../DataManager/SlotsLogic";
import SlotsVScroll from "./SlotsVScroll";

const {ccclass, property} = _decorator;

@ccclass("SlotsComScroll")
export default class SlotsComScroll extends Component {

    @property(Prefab)
    fruitScrollPrefab: Prefab = null;

    @property(Node)
    content: Node = null;

    private SlotsVScrollList:Array<SlotsVScroll> = [];
    private mThreeLineData = [];
    private mTargetData = [];
    start () {
        this.createFruitScroll();
    }

    // private POSX_ARR = [90,300,510,720,930]
    // 创建水果列
    createFruitScroll()
    {
        this.content.removeAllChildren()
        
        for (let i = 0; i<SLOT_ROW_COUNT; i++)
        {
            let pScroll = instantiate(this.fruitScrollPrefab);
            // pScroll.setPosition(v3(this.POSX_ARR[i], 0, 0))
            pScroll.setPosition(v3(0,0,0))
            this.content.addChild(pScroll)
            this.SlotsVScrollList[i] = pScroll.getComponent(SlotsVScroll);
            this.SlotsVScrollList[i].setFlagIndex(i);
        }
    }

    // 计算结果
    CalcResult()
    {
        this.mThreeLineData = []
        for (let i = SLOT_COL_COUNT-1; i >= 0; i--)
        {
            for (let j = 0; j < SLOT_ROW_COUNT; i++)
            {
                this.mThreeLineData.push(this.SlotsVScrollList[j].mElSpData[i][2])
            }
        }
        return Logic.CalcResult(this.mThreeLineData);
    }
    
    //idx为0~4  data 为竖排的3个元素
    ScrollRow(idx:number)
    {
        // log("[ScrollRow] this.mTargetData.length", this.mTargetData.length)
        if (this.mTargetData.length == 0 )
            this.SlotsVScrollList[idx].startSlot2(0.2, 0.8, 1, null, true)
        else
        {
            this.SlotsVScrollList[idx].startSlot(this.mTargetData[idx], 0, 3, 3+(idx+1)*5, idx)
        }
    }

    // 转动
    Scroll(FruitIds:Array<number>)
    {
        log("[Slots]Scroll FruitIds", FruitIds)
        this.stopActions();
        this.mTargetData = [];
        if (FruitIds != null)
        {
            for (let i=0; i < SLOT_ROW_COUNT; i++)
            {
                let tRowData = [];
                for (let n = SLOT_COL_COUNT-1; n >=0; n--)
                {
                    tRowData.push(FruitIds[n*5+i]);
                }
                this.mTargetData.push(tRowData);
                this.ScrollRow(i);
            }

        } else
        {
            for (let i=0; i < SLOT_ROW_COUNT; i++)
            {
                this.ScrollRow(i);
            }
        }
    }

    // 停止动作
    stopActions()
    {
        for (let i=0; i < SLOT_ROW_COUNT; i++)
        {
            this.SlotsVScrollList[i].stopElesAction()
        }
    }

    getSlotEle(lineid,idx)
    {
        let pResult = Logic.getColAndRow(lineid, idx);
        let col = pResult.col;
        let row = pResult.row;
        return this.SlotsVScrollList[row].mElSpData[col];
    }

    SlotCleanAni()
    {
        for (let i=0; i < SLOT_ROW_COUNT; i++)
        {
            this.SlotsVScrollList[i].SlotCleanAni();
        }
    }

    playAni(lineid, idx)
    {
        let pResult = Logic.getColAndRow(lineid, idx);
        let col = pResult.col;
        let row = pResult.row;
        this.SlotsVScrollList[row].playAni(col)
    }

    playScatterAni(tPs:Array<any>)
    {
        for (let i=0; i < SLOT_ROW_COUNT; i++)
        {
            this.SlotsVScrollList[i].playScatter(tPs)
        }
    }


    playBonusAni()
    {
        for (let i=0; i < SLOT_ROW_COUNT; i++)
        {
            this.SlotsVScrollList[i].playBonus()
        }
    }

    playJackportAni()
    {
        for (let i=0; i < SLOT_ROW_COUNT; i++)
        {
            this.SlotsVScrollList[i].playJackport()
        }
    }

    getWinType(winResult:any,lineResult:Array<any>)
    {
        return Logic.judeWinType(winResult,lineResult)
    }

}

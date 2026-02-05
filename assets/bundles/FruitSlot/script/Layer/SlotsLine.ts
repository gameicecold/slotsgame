
import { Component, _decorator, sp,Node } from "cc";

const {ccclass, property} = _decorator;

@ccclass("SlotsLine")
export default class SlotsLine extends Component {

    // 线列表
    @property(Node)
    lineList: Array<Node> = [];
    // 动画列表
    @property(sp.Skeleton)
    lineAniList: Array<sp.Skeleton> = [];

    start () {
        this.hideAllLine();
    }

    // 隐藏所有线
    public hideAllLine()
    {
        for (let i = 0; i < this.lineList.length; i++)
        {
            this.lineList[i].active = false;
        }

        for (let i = 0; i < this.lineAniList.length; i++)
        {
            this.lineAniList[i].node.active = false;
        }
    }

    // 显示线
    public showLine(nIndex:number, isShowLight:boolean = true)
    {
        if (nIndex < this.lineList.length)
        {
            this.lineList[nIndex].active = true;
            let pLight = this.lineList[nIndex].getChildByName("light_sp");
            pLight.active = isShowLight;
        }

        if (nIndex < this.lineAniList.length)
        {
            this.lineAniList[nIndex].node.active = true;
            let actionName = String(nIndex+1)
            this.lineAniList[nIndex].setAnimation(0, actionName, true);
        }
    }
}

import { _decorator, Component, instantiate, log, Node, Prefab } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { KoEventConf } from "../../../../Script/Model/HallConst";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { Daily7DaysVipItem } from "./Item/Daily7DaysVipItem";
import PaySelectNode from "./PaySelectNode";

@ccclass('SevenDaysVipLayer')
export class SevenDaysVipLayer extends Component {
    @property(Node)
    content: Node | null = null;
    @property(Prefab)
    selectPre: Prefab | null = null;
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    private selectNode;
    start () {
    //     GlobalUserItem.TDOnEvent("weekvip_open");
    //     this.selectNode = instantiate(this.selectPre);
    //     this.node.addChild( this.selectNode);

    //    // ExternalFun.getEventCenter().on("MSG_GET_VIP7DAYS_CONF",this.onGetVConfig,this);
    //     this.createArray(HallConfig.vip7daysArray);
    }
    onGetVConfig(data){
        // this.createArray(HallConfig.vip7daysArray);
    }
    createArray(data){
       // this.funbuy(data);
        // for(let i=0;i<this.content.children.length;i++){
        //     var child = this.content.children[i];
        //     var itemSp = child.getComponent(Daily7DaysVipItem);
        //     itemSp.setData(data[i],i);
        //     itemSp.setPrice(data[i].PayAmount);
        //     // itemSp.setDec(data[i]);
        //     itemSp.setFunBuy(this.funbuy.bind(this));
        // }
    }
    funbuy(curItemInfo){
        log("onClickBuy7Days")
        this.selectNode.getComponent(PaySelectNode).showSelectPaytype(curItemInfo,this.node)
    }
    onClickClose(){
        AudioPlay.getInstance().playWindowSound(0);

        this.node.removeFromParent();
    }
   // update (dt) {}
}
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { HallDataMgr } from "../../External/HallDataMgr";
import { WkdaysItem } from "./WkdaysItem";

import { AudioPlay } from "../../../../../Script/External/AudioPlay";
import { HttpMgr } from "../../../../../Script/Net/HttpMgr";
import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import SceneManager from "../../../../../Script/Model/SceneManager";
import { Button, Component, _decorator,Node, log } from "cc";

const {ccclass, property} = _decorator;

// week vip周卡 （wzlrekLay.prefab）
@ccclass
export class WkdaysVpLa extends Component {
    
    @property(Button)
    bclose: Button = null;
    
    // @property(Node)
    // nrule: Node = null;

    // @property(ToggleContainer)
    // topretn: ToggleContainer = null;

    @property(Node)
    cparetn: Node = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    private tpgtype = 0;//0:7天 1:30天
    private _data = null;

    start () {
        // 按钮监听
        this.bclose.node.on(Node.EventType.TOUCH_END, this.cickgb, this);

        // 周卡内容隐藏
        for(let i =0;i<this.cparetn.children.length;i++){
            this.cparetn.children[i].active = false
        }

        // 请求周卡信息
        this.requestWeedlyData();

        ExternalFun.getEventCenter().on("WeekVipReqWeekData", this.requestWeedlyData, this);

        ExternalFun.getEventCenter().on("CLOSE_WEEK_VIP_LAYER", this.cickgb, this);
    }

    protected onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    // protected onDestroy(): void {
    //     ExternalFun.getEventCenter().targetOff(this);
    // }

    // 请求周卡信息
    public requestWeedlyData()
    {
        // http请求
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/active/weekCard/info";
        let params = "userId=" + GlobalUserItem.dwUserID
		var self = this
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && pInfo){
                log("[requestWeedlyData]pInfo", pInfo)
                if(pInfo.code == 200){
                    this._data = pInfo.data;
                    this.initView()
                }else{
                    this.node.removeFromParent()
                }
            }else
            {
                log("[requestWeedlyData] err", err)
                this.node.removeFromParent()
            }

        })
    }

    // 数据初始化界面
    initView()
    {
        log("[initView] data", this._data)
        for (let index = 0; index < this.cparetn.children.length; index++) {
            this.cparetn.children[index].getComponent(WkdaysItem).initData(this._data[index])
            this.cparetn.children[index].active = true
        }

        // 获取的数据有4个，只取后3个
        // for(let i = 0; i<3; i++){
        //     var sdkr = this.cparetn.children[i];
        //     sdkr.active = true;
        //     var sodsp = sdkr.getComponent(WkdaysItem);
        //     if (this._data[i+1])
        //     {
        //         sodsp.initData(this._data[i+1]);
        //     }
        // }
    }

    // 关闭按钮
    cickgb(){
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();

        ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
    }

    // update (dt) {}
}

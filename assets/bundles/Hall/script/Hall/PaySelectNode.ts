// // Learn TypeScript:
// //  - [Chinese] https://docs.cocos.com/creator/manual/zh/scripting/typescript.html
// //  - [English] http://www.cocos2d-x.org/docs/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - [Chinese] https://docs.cocos.com/creator/manual/zh/scripting/reference/attributes.html
// //  - [English] http://www.cocos2d-x.org/docs/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - [Chinese] https://docs.cocos.com/creator/manual/zh/scripting/life-cycle-callbacks.html
// //  - [English] http://www.cocos2d-x.org/docs/creator/manual/en/scripting/life-cycle-callbacks.html
// // import { AlertRW } from "../../../../Script/publicView/AlertRW";

import { _decorator, Component, Toggle, Node, Prefab, instantiate, sys, log } from 'cc';
const { ccclass, property } = _decorator;

import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";

@ccclass('PaySelectNode')

export default class PaySelectNode extends Component {


    @property(Toggle)
    paytmButton: Toggle = null;
    @property(Toggle)
    upiButton: Toggle = null;
    @property(Node)
    nextButton: Node = null;
    @property(Prefab)
    infoNodePre: Prefab = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        this.node.active = false;

        // let builder = protobuf.newBuilder();
        // protobuf.protoFromFile('xxx.proto', builder);
        // protobuf.protoFromFile('yyy.proto', builder);
        // let PB = builder.build('grace.proto.msg');
    }

    private curItemInfo;
    private parentNode: Node = null;

    private _email;
    private _phone;
    public _name;
    private selectType;
    private infoNode;
    private _closeFun;
    private _remnoveParentFun;

    private parentButton;
    private _successFun;

    ShopPaytypeNext(paytype = null) {
        // this.node.active = true;
        this.infoNode = instantiate(this.infoNodePre);
        this.infoNode.parent = this.node.parent;
        this.infoNode.active = false;

        var email = sys.localStorage.getItem("shop_email");
        var phone = sys.localStorage.getItem("shop_phone");
        var name = sys.localStorage.getItem("shop_name");
        // email = null;
        // phone = null;
        log("emailemail", email)
        log("phonephone", phone)

        log("namename", name)

        if (email && phone && name) {
            this._email = email;
            this._phone = phone;
            this._name = name;
            if (paytype) {
                this.ShoponPay(paytype);
            } else {
                if (this.upiButton.isChecked) {
                    this.ShoponPay("UPI");
                } else if (this.paytmButton.isChecked) {
                    this.ShoponPay("PayTM");
                }
            }

        } else {
            if (paytype) {
                this.selectType = paytype
            } else {
                if (this.upiButton.isChecked) {
                    this.selectType = "UPI";
                } else if (this.paytmButton.isChecked) {
                    this.selectType = "PayTM";
                }
            }

            this.OnClockOpenInfo();
        }
    }
    OnClockOpenInfo() {
        // this.infoNode.active = true;
        // var alertrwsp: AlertRW = this.infoNode.getComponent(AlertRW);
        // alertrwsp.setFun(this.OnClickInfoClose.bind(this), this.ShopPaytypeNext.bind(this));
    }
    OnClickInfoClose() {
        if (this._closeFun) {
            this._closeFun()
        }
    }

    PaytypeNext(paytype) {

        // if (this.parentNode.name == "shopLayer") {
        // if (paytype.type != "touchend") {
        //     this.ShoponPay(paytype);
        // } else {
        this.ShopPaytypeNext(paytype);
        // }
        // return
        // }

        // if (paytype.type != "touchend") {
        //     this.onPay(paytype);
        // } else {
        //     if (this.upiButton.isChecked) {
        //         this.onPay("UPI");
        //     } else if (this.paytmButton.isChecked) {
        //         this.onPay("PayTM");
        //     }
        // }
    }
    ShoponPay(payType) {
        log("ShoponPay", this.curItemInfo)
        sys.localStorage.setItem("shop_payType", payType);

        if (this._remnoveParentFun) {
            this._remnoveParentFun()
        }
        HttpMgr.getInstance().addCash(this.curItemInfo, this._phone, this._email, this._name, payType, (jdata: { code: any; }) => {
            if (!jdata.code) {
                if (this._remnoveParentFun) {
                    this._remnoveParentFun()
                }
                if (this._successFun ) {
                    this._successFun()
                }
               
            } else {
                if (this._remnoveParentFun) {
                    this._remnoveParentFun()
                }
            }

        });
    }

    showSelectPaytype(curItemInfo, parentNode, closeFun: Function, remnoveParentFun: Function,successFun: Function) {

        this.curItemInfo = curItemInfo;
        this.parentNode = parentNode;
        if (closeFun) {
            this._closeFun = closeFun;
        }
        if (remnoveParentFun) {
            this._remnoveParentFun = remnoveParentFun
        }
        if (successFun) {
            this._successFun =  successFun
        }
        if (GlobalUserItem.PhyTypeList.length == 1) {
            log("GlobalUserItem.PhyTypeList", GlobalUserItem.PhyTypeList)
            this.PaytypeNext(GlobalUserItem.PhyTypeList[0])
            return;
        }
        this.node.active = true;

        let upiNode = this.upiButton.node.parent;
        let paytmButton = this.paytmButton.node.parent;
        upiNode.active = false;
        paytmButton.active = false;

        var payType = sys.localStorage.getItem("shop_payType");
        log("element", payType)

        for (let i = 0; i < GlobalUserItem.PhyTypeList.length; i++) {
            const element = GlobalUserItem.PhyTypeList[i];
            log("element", element)
            if (element == "PayTM") {
                paytmButton.active = true;
            } else if (element == "UPI") {
                upiNode.active = true;
            }
        }

        this.upiButton.isChecked = false;
        this.paytmButton.isChecked = false;
        if (payType == "UPI") {
            this.upiButton.isChecked = true;
        } else {
            this.paytmButton.isChecked = true;
        }
    }
    onClickClose() {
        if (this._closeFun) {
            log("_closeFuns")
            this._closeFun()

        }
        this.node.active = false;
        // if (this.parentButton) {
        //     this.parentButton.interactable = true;
        // }

    }
    onPay(payType) {
        sys.localStorage.setItem("shop_payType", payType);
        HttpMgr.getInstance().addCash(this.curItemInfo, "", "", "", payType, (jdata: { code: any; }) => {
            if (!jdata.code) {
                if (this._remnoveParentFun) {
                    this._remnoveParentFun()
                }
            } else {
                if (this._remnoveParentFun) {
                    this._remnoveParentFun()
                }
            }
        });
    }
    // update (dt) {}
}

///<reference path="iapp.d.ts"/>
'use strict';

declare var easyquery: any;

class App implements IApp {
    EqCalled: any;
    EqCloseHeaderBlock: any;
    getCurrentPaging: any
    localizedContent: any;

    constructor() {
        $(document).ready(() => {
            this.init();
        });
    }
    init() {
        app.EqCalled = false;
        app.EqCloseHeaderBlock = false;
        $("body").addClass("loaded");
        $.urlParam = function (name) {
            var results = new RegExp('[\?&]' + name + '=([^&#]*)')
                .exec(window.location.search);

            return (results !== null) ? results[1] || 0 : false;
        };

        window.easyQuerySettings = {
            loadDefaultModel: false,
            loadQueryOnStart: false,
            loadModelOnStart: false,
            useBootstrap: true,
            clearResultOnQueryChange: false,
            endpoint: '/api/eq',
            widgets: {
                filterBar: {
                    queryPanel: {
                        showPoweredBy: false,
                        attrElementFormat: "{entity} {attr}"
                    }
                }
            },
            onError: function (error) {
                window.EqView.getContext().getQuery().userConditions = {};
                //app.loadingHide();
            },
            onProcessStart: function (data) {
                //app.loadingStart();
            },
            onProcessEnd: function (data) {
                //app.loadingHide();
            }
        }
    }

    EQInitSearch(modelName, filter: Array<any> = null, sort: Array<any> = null) {
        var view = window.EqView;
        if (view) {
            var context = view.getContext();
            context.loadModel({
                modelId: modelName,
                success: (modelData) => {
                    context.dataModel.setData(modelData);
                    if (filter != null || sort != null) {
                        var query = context.getQuery();
                        $.each(filter, function (index, value) {
                            let cond = query.addSimpleCondition(value);
                            cond.expressions[cond.expressions.length - 1].text = value.text;
                            if (typeof (value.enabled) !== 'undefined' && value.enabled == false) {
                                cond.enabled = false;
                            }
                            if (typeof (value.readOnly) !== 'undefined' && value.readOnly == true) {
                                cond.readOnly = true;
                            }
                        });
                        $.each(sort, function (index, value) {
                            query.addColumn({
                                attributeId: value.attributeId,
                                sorting: value.sorting,
                                enabled: value.enabled,
                                readonly: value.readonly,
                                justsorted: value.justsorted
                            });
                        });
                        context.refreshWidgets();
                        if (!app.EqCloseHeaderBlock) {
                            $('.eqjs-fb-header-arrowblock').trigger('click');
                        }

                        window.eqIsPaging = true;
                        var tz = $('body').data('clienttz');
                        window.eqObject = {
                            query: query.toJSONData(),
                            options: { page: 1, pageSize: 10, timezone: tz }
                        };
                        window.EqGridSelector.data(window.EqWidgetSelector).dataSource.read();
                    }

                    $("#FilterBar").removeClass("disable-filter-div");
                    if (app.EqCalled) {
                        app.EqCalled = false;
                        $('.eqjs-fb-header-link').trigger('click');
                    }
                }
            });
        }
    }
    EQConfigSearch(serviceUrl, modelName, gridSelector, widget = 'kendoGrid', showQuerySaver: boolean = false, filter: Array<any> = null, sort: Array<any> = null) {
        window.eqObject = null;
        window.EqGridSelector = $(gridSelector);
        window.EqWidgetSelector = widget;
        if (!window.EqView) {
            var tz = $('body').data('clienttz');
            var offset = $('body').data('offset');
            var eqJsKey = $('body').data('eqjskey');
            let view = new easyquery.ui.DataFilterView();
            let context = view.getContext();
            context.useEnterprise(eqJsKey);
            context.setDefaultModelId(modelName);
            context.getServices().registerDataFetcherResolver((context) => new EqfilterCustom(context, tz, offset));
            view.init(window.easyQuerySettings);
            window.EqView = view;
        }
        else {
            window.EqView.context.setDefaultModelId(modelName);
        }

        if (window.EqView.getContext().getModel().aggrFunctions.length > 0) {
            window.EqView.getContext().clearQuery();
        }

        app.EQInitSearch(modelName, filter, sort);


        var name = $('.query-name-eqjs').val();
        var userid = $('.profile span').data('id').toString();
        var userCondition = {
            "tag": 1,
            "op": "Equal",
            "exprs": [
                { "tag": 2, "id": window.EqView.getContext().getQuery().model.id + ".User.Id" },
                { "id": null, "tag": 1, "kind": 0, "dtype": 8, "val": userid, "txt": userid }
            ]
        }
        if ((window.EqView.getContext().getQuery().root.conditions.length > 0 ||
            window.EqView.getContext().getQuery().getJustSortedColumns().length > 0) && (name as any).length > 0) {
            var query = window.EqView.getContext().getQuery();
            if ($('.section').data('isuser')) {
                query.extraData.customConditions = JSON.parse(JSON.stringify(query.toJSONData().root.conds));
                query.extraData.customConditions.push(userCondition);
            }

            var gridOptions = window.EqGridSelector.data(window.EqWidgetSelector).getOptions();
            query.extraData.columns = gridOptions.columns.filter(x => x.title != 'Actions');
        } else {

            window.EqView.getContext().getQuery().userConditions = {};
        }
    };
}

let app = new App();
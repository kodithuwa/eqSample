class EqfilterCustom extends easyquery.core.EqServerDataFetcher {
    constructor(context, timezone, offset) {
        super(context);
        this.tz = timezone;
        this.offset = offset;
    }
    fetchData(params) {
        return new Promise((resolve, reject) => {
            if (window.EqView) {
                var context = window.EqView.getContext();
                context.getQuery().extraData = {};
                var filterObj = {
                    query: context.getQuery().toJSONData(),
                    options: params.options
                };
                if ($('.eqjs-fb-querypanelblock:visible').length > 0) {
                    if (context.getQuery().root.conditions.length > 0 ||
                        context.getQuery().getJustSortedColumns().filter(x => x.sorting > 0).length > 0) {
                        window.eqIsPaging = !window.eqObject;
                        window.eqObject = filterObj;
                        if (context.getQuery().getJustSortedColumns().filter(x => x.sorting > 0).length == 0) {
                            window.eqObject.query.extraData.sort = JSON.stringify([{ member: "id", sortDirection: 1 }]);
                        }
                        window.EqGridSelector.data(window.EqWidgetSelector).dataSource.read();
                    }
                    else if (window.eqObject) {
                        window.eqObject = null;
                        window.EqGridSelector.data(window.EqWidgetSelector).dataSource.read();
                    }
                    else {
                        window.eqObject = null;
                    }
                    $("#FilterBar").removeClass("disable-filter-div");
                }
            }
        });
    }
}
//# sourceMappingURL=eqfilterCustom.js.map
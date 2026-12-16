/*
 * This program is part of the OpenLMIS logistics management information system platform software.
 * Copyright © 2017 VillageReach
 *
 * This program is free software: you can redistribute it and/or modify it under the terms
 * of the GNU Affero General Public License as published by the Free Software Foundation, either
 * version 3 of the License, or (at your option) any later version.
 *  
 * This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY;
 * without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. 
 * See the GNU Affero General Public License for more details. You should have received a copy of
 * the GNU Affero General Public License along with this program. If not, see
 * http://www.gnu.org/licenses.  For additional information contact info@OpenLMIS.org. 
 */

(function() {

    'use strict';

    /**
     * @ngdoc service
     * @name report.reportUrlFactory
     *
     * @description
     * A factory that takes a URL and prepends the reports path to the url.
     */
    angular
        .module('report')
        .factory('reportUrlFactory', reportUrlFactory);

    reportUrlFactory.$inject = ['openlmisUrlFactory', 'pathFactory', 'localStorageService'];

    function reportUrlFactory(openlmisUrlFactory, pathFactory, localStorageService) {
        var reportUrl = '/api/reports/templates',
            factory = {
                buildUrl: buildUrl
            };

        return factory;

        /**
         * @ngdoc method
         * @methodOf report.reportUrlFactory
         * @name buildUrl
         *
         * @description
         * Prepares an URL for the given partial URL, report, values and format. The selected values
         * are encoded, so characters such as [, & or + in a product name reach the server unchanged.

         * @param   {String}    url             the url fragment to prepend the reports url before
         * @param   {Object}    report          the report to return url for
         * @param   {Object}    selectedValues  the values selected for report parameters
         * @param   {String}    format          the format of report to return url for
         * @return  {String}                    url that is directed towards the OpenLMIS Reporting
         */
        function buildUrl(url, report, selectedValues, format) {
            url = pathFactory(reportUrl, url, report.id, format);

            var requestParameters = '';
            // RDC customization ODRC-199: encode the values; drop this file once report-ui has the fix (5.4.0)
            angular.forEach(report.templateParameters, function(parameter) {
                requestParameters = requestParameters + parameter.name + '=' +
                    encodeURIComponent(selectedValues[parameter.name]) + '&&';
            });

            var locale = localStorageService.get('current_locale');
            if (locale) {
                requestParameters = requestParameters + 'lang=' + locale + '&&';
            }

            return openlmisUrlFactory(url + '?' + requestParameters);
        }
    }

})();

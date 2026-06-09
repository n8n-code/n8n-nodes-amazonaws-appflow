import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Connector Profile",
					"value": "Create Connector Profile",
					"action": "Create Connector Profile",
					"description": " Creates a new connector profile associated with your Amazon Web Services account. There is a soft quota of 100 connector profiles per Amazon Web Services account. If you need more connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team through the Amazon AppFlow support channel. In each connector profile that you create, you can provide the credentials and properties for only one connector.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/create-connector-profile"
						}
					}
				},
				{
					"name": "Create Flow",
					"value": "Create Flow",
					"action": "Create Flow",
					"description": " Enables your application to create a new flow using Amazon AppFlow. You must create a connector profile before calling this API. Please note that the Request Syntax below shows syntax for multiple destinations, however, you can only transfer data to one item in this list at a time. Amazon AppFlow does not currently support flows to multiple destinations at once. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/create-flow"
						}
					}
				},
				{
					"name": "Delete Connector Profile",
					"value": "Delete Connector Profile",
					"action": "Delete Connector Profile",
					"description": " Enables you to delete an existing connector profile. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/delete-connector-profile"
						}
					}
				},
				{
					"name": "Delete Flow",
					"value": "Delete Flow",
					"action": "Delete Flow",
					"description": " Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow validates the request by checking the flow configuration and status. You can delete flows one at a time. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/delete-flow"
						}
					}
				},
				{
					"name": "Describe Connector",
					"value": "Describe Connector",
					"action": "Describe Connector",
					"description": "Describes the given custom connector registered in your Amazon Web Services account. This API can be used for custom connectors that are registered in your account and also for Amazon authored connectors.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describe-connector"
						}
					}
				},
				{
					"name": "Describe Connector Entity",
					"value": "Describe Connector Entity",
					"action": "Describe Connector Entity",
					"description": " Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describe-connector-entity"
						}
					}
				},
				{
					"name": "Describe Connector Profiles",
					"value": "Describe Connector Profiles",
					"action": "Describe Connector Profiles",
					"description": "<p> Returns a list of <code>connector-profile</code> details matching the provided <code>connector-profile</code> names and <code>connector-types</code>. Both input lists are optional, and you can use them to filter the result. </p> <p>If no names or <code>connector-types</code> are provided, returns all connector profiles in a paginated form. If there is no match, this operation returns an empty list.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describe-connector-profiles"
						}
					}
				},
				{
					"name": "Describe Connectors",
					"value": "Describe Connectors",
					"action": "Describe Connectors",
					"description": " Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If there are more connectors than can be returned in one page, the response contains a <code>nextToken</code> object, which can be be passed in to the next call to the <code>DescribeConnectors</code> API operation to retrieve the next page. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describe-connectors"
						}
					}
				},
				{
					"name": "Describe Flow",
					"value": "Describe Flow",
					"action": "Describe Flow",
					"description": " Provides a description of the specified flow. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describe-flow"
						}
					}
				},
				{
					"name": "Describe Flow Execution Records",
					"value": "Describe Flow Execution Records",
					"action": "Describe Flow Execution Records",
					"description": " Fetches the execution history of the flow. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/describe-flow-execution-records"
						}
					}
				},
				{
					"name": "List Connector Entities",
					"value": "List Connector Entities",
					"action": "List Connector Entities",
					"description": " Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for <i>Account</i> and <i>Opportunity</i> entities, or query ServiceNow for the <i>Incident</i> entity. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/list-connector-entities"
						}
					}
				},
				{
					"name": "List Connectors",
					"value": "List Connectors",
					"action": "List Connectors",
					"description": "Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/list-connectors"
						}
					}
				},
				{
					"name": "List Flows",
					"value": "List Flows",
					"action": "List Flows",
					"description": " Lists all of the flows associated with your account. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/list-flows"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": " Retrieves the tags that are associated with a specified flow. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": " Applies a tag to the specified flow. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Register Connector",
					"value": "Register Connector",
					"action": "Register Connector",
					"description": "Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/register-connector"
						}
					}
				},
				{
					"name": "Start Flow",
					"value": "Start Flow",
					"action": "Start Flow",
					"description": " Activates an existing flow. For on-demand flows, this operation runs the flow immediately. For schedule and event-triggered flows, this operation activates the flow. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/start-flow"
						}
					}
				},
				{
					"name": "Stop Flow",
					"value": "Stop Flow",
					"action": "Stop Flow",
					"description": " Deactivates the existing flow. For on-demand flows, this operation returns an <code>unsupportedOperationException</code> error message. For schedule and event-triggered flows, this operation deactivates the flow. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/stop-flow"
						}
					}
				},
				{
					"name": "Unregister Connector",
					"value": "Unregister Connector",
					"action": "Unregister Connector",
					"description": "Unregisters the custom connector registered in your account that matches the connector label provided in the request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/unregister-connector"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": " Removes a tag from the specified flow. ",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				},
				{
					"name": "Update Connector Profile",
					"value": "Update Connector Profile",
					"action": "Update Connector Profile",
					"description": " Updates a given connector profile associated with your account. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/update-connector-profile"
						}
					}
				},
				{
					"name": "Update Connector Registration",
					"value": "Update Connector Registration",
					"action": "Update Connector Registration",
					"description": "<p>Updates a custom connector that you've previously registered. This operation updates the connector with one of the following:</p> <ul> <li> <p>The latest version of the AWS Lambda function that's assigned to the connector</p> </li> <li> <p>A new AWS Lambda function that you specify</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/update-connector-registration"
						}
					}
				},
				{
					"name": "Update Flow",
					"value": "Update Flow",
					"action": "Update Flow",
					"description": " Updates an existing flow. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/update-flow"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /create-connector-profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Profile Name",
			"name": "connectorProfileName",
			"type": "string",
			"default": "",
			"description": " The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ",
			"routing": {
				"send": {
					"property": "connectorProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Kms Arn",
			"name": "kmsArn",
			"type": "string",
			"default": "",
			"description": " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
			"routing": {
				"send": {
					"property": "kmsArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Type",
			"name": "connectorType",
			"type": "options",
			"default": "Salesforce",
			"description": " The type of connector, such as Salesforce, Amplitude, and so on. ",
			"options": [
				{
					"name": "Salesforce",
					"value": "Salesforce"
				},
				{
					"name": "Singular",
					"value": "Singular"
				},
				{
					"name": "Slack",
					"value": "Slack"
				},
				{
					"name": "Redshift",
					"value": "Redshift"
				},
				{
					"name": "S 3",
					"value": "S3"
				},
				{
					"name": "Marketo",
					"value": "Marketo"
				},
				{
					"name": "Googleanalytics",
					"value": "Googleanalytics"
				},
				{
					"name": "Zendesk",
					"value": "Zendesk"
				},
				{
					"name": "Servicenow",
					"value": "Servicenow"
				},
				{
					"name": "Datadog",
					"value": "Datadog"
				},
				{
					"name": "Trendmicro",
					"value": "Trendmicro"
				},
				{
					"name": "Snowflake",
					"value": "Snowflake"
				},
				{
					"name": "Dynatrace",
					"value": "Dynatrace"
				},
				{
					"name": "Infornexus",
					"value": "Infornexus"
				},
				{
					"name": "Amplitude",
					"value": "Amplitude"
				},
				{
					"name": "Veeva",
					"value": "Veeva"
				},
				{
					"name": "Event Bridge",
					"value": "EventBridge"
				},
				{
					"name": "Lookout Metrics",
					"value": "LookoutMetrics"
				},
				{
					"name": "Upsolver",
					"value": "Upsolver"
				},
				{
					"name": "Honeycode",
					"value": "Honeycode"
				},
				{
					"name": "Customer Profiles",
					"value": "CustomerProfiles"
				},
				{
					"name": "SAPO Data",
					"value": "SAPOData"
				},
				{
					"name": "Custom Connector",
					"value": "CustomConnector"
				},
				{
					"name": "Pardot",
					"value": "Pardot"
				}
			],
			"routing": {
				"send": {
					"property": "connectorType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Connector Label",
			"name": "connectorLabel",
			"type": "string",
			"default": "",
			"description": "The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.",
			"routing": {
				"send": {
					"property": "connectorLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Mode",
			"name": "connectionMode",
			"type": "options",
			"default": "Public",
			"description": " Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ",
			"options": [
				{
					"name": "Public",
					"value": "Public"
				},
				{
					"name": "Private",
					"value": "Private"
				}
			],
			"routing": {
				"send": {
					"property": "connectionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Profile Config",
			"name": "connectorProfileConfig",
			"type": "json",
			"default": "{\n  \"connectorProfileProperties\": {\n    \"Amplitude\": {},\n    \"Datadog\": {},\n    \"Dynatrace\": {},\n    \"GoogleAnalytics\": {},\n    \"Honeycode\": {},\n    \"InforNexus\": {},\n    \"Marketo\": {},\n    \"Redshift\": {},\n    \"Salesforce\": {},\n    \"ServiceNow\": {},\n    \"Singular\": {},\n    \"Slack\": {},\n    \"Snowflake\": {},\n    \"Trendmicro\": {},\n    \"Veeva\": {},\n    \"Zendesk\": {},\n    \"SAPOData\": {\n      \"applicationHostUrl\": {},\n      \"applicationServicePath\": {},\n      \"portNumber\": {},\n      \"clientNumber\": {},\n      \"logonLanguage\": {},\n      \"privateLinkServiceName\": {},\n      \"oAuthProperties\": {}\n    },\n    \"CustomConnector\": {},\n    \"Pardot\": {}\n  },\n  \"connectorProfileCredentials\": {}\n}",
			"description": " Defines the connector-specific configuration and credentials for the connector profile. ",
			"routing": {
				"send": {
					"property": "connectorProfileConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /create-flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flow Name",
			"name": "flowName",
			"type": "string",
			"default": "",
			"description": " The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ",
			"routing": {
				"send": {
					"property": "flowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " A description of the flow you want to create. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Kms Arn",
			"name": "kmsArn",
			"type": "string",
			"default": "",
			"description": " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
			"routing": {
				"send": {
					"property": "kmsArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trigger Config",
			"name": "triggerConfig",
			"type": "json",
			"default": "{\n  \"triggerProperties\": {}\n}",
			"description": " The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ",
			"routing": {
				"send": {
					"property": "triggerConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Flow Config",
			"name": "sourceFlowConfig",
			"type": "json",
			"default": "{\n  \"apiVersion\": {},\n  \"connectorProfileName\": {},\n  \"sourceConnectorProperties\": {},\n  \"incrementalPullConfig\": {}\n}",
			"description": " Contains information about the configuration of the source connector used in the flow. ",
			"routing": {
				"send": {
					"property": "sourceFlowConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Flow Config List",
			"name": "destinationFlowConfigList",
			"type": "json",
			"default": "[\n  {\n    \"apiVersion\": {},\n    \"connectorProfileName\": {},\n    \"destinationConnectorProperties\": {}\n  }\n]",
			"description": " The configuration that controls how Amazon AppFlow places data in the destination connector. ",
			"routing": {
				"send": {
					"property": "destinationFlowConfigList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tasks",
			"name": "tasks",
			"type": "json",
			"default": "[\n  {\n    \"sourceFields\": [\n      null\n    ],\n    \"connectorOperator\": {},\n    \"destinationField\": {},\n    \"taskType\": {},\n    \"taskProperties\": {}\n  }\n]",
			"description": " A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ",
			"routing": {
				"send": {
					"property": "tasks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": " The tags used to organize, track, or control access for your flow. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Metadata Catalog Config",
			"name": "metadataCatalogConfig",
			"type": "json",
			"default": "{\n  \"glueDataCatalog\": {\n    \"roleArn\": {},\n    \"databaseName\": {},\n    \"tablePrefix\": {}\n  }\n}",
			"description": "Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.",
			"routing": {
				"send": {
					"property": "metadataCatalogConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /delete-connector-profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Profile Name",
			"name": "connectorProfileName",
			"type": "string",
			"default": "",
			"description": " The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ",
			"routing": {
				"send": {
					"property": "connectorProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Force Delete",
			"name": "forceDelete",
			"type": "boolean",
			"default": true,
			"description": " Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ",
			"routing": {
				"send": {
					"property": "forceDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /delete-flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flow Name",
			"name": "flowName",
			"type": "string",
			"default": "",
			"description": " The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ",
			"routing": {
				"send": {
					"property": "flowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flow"
					]
				}
			}
		},
		{
			"displayName": "Force Delete",
			"name": "forceDelete",
			"type": "boolean",
			"default": true,
			"description": " Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ",
			"routing": {
				"send": {
					"property": "forceDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /describe-connector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Type",
			"name": "connectorType",
			"type": "options",
			"default": "Salesforce",
			"description": "The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.",
			"options": [
				{
					"name": "Salesforce",
					"value": "Salesforce"
				},
				{
					"name": "Singular",
					"value": "Singular"
				},
				{
					"name": "Slack",
					"value": "Slack"
				},
				{
					"name": "Redshift",
					"value": "Redshift"
				},
				{
					"name": "S 3",
					"value": "S3"
				},
				{
					"name": "Marketo",
					"value": "Marketo"
				},
				{
					"name": "Googleanalytics",
					"value": "Googleanalytics"
				},
				{
					"name": "Zendesk",
					"value": "Zendesk"
				},
				{
					"name": "Servicenow",
					"value": "Servicenow"
				},
				{
					"name": "Datadog",
					"value": "Datadog"
				},
				{
					"name": "Trendmicro",
					"value": "Trendmicro"
				},
				{
					"name": "Snowflake",
					"value": "Snowflake"
				},
				{
					"name": "Dynatrace",
					"value": "Dynatrace"
				},
				{
					"name": "Infornexus",
					"value": "Infornexus"
				},
				{
					"name": "Amplitude",
					"value": "Amplitude"
				},
				{
					"name": "Veeva",
					"value": "Veeva"
				},
				{
					"name": "Event Bridge",
					"value": "EventBridge"
				},
				{
					"name": "Lookout Metrics",
					"value": "LookoutMetrics"
				},
				{
					"name": "Upsolver",
					"value": "Upsolver"
				},
				{
					"name": "Honeycode",
					"value": "Honeycode"
				},
				{
					"name": "Customer Profiles",
					"value": "CustomerProfiles"
				},
				{
					"name": "SAPO Data",
					"value": "SAPOData"
				},
				{
					"name": "Custom Connector",
					"value": "CustomConnector"
				},
				{
					"name": "Pardot",
					"value": "Pardot"
				}
			],
			"routing": {
				"send": {
					"property": "connectorType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector"
					]
				}
			}
		},
		{
			"displayName": "Connector Label",
			"name": "connectorLabel",
			"type": "string",
			"default": "",
			"description": "The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.",
			"routing": {
				"send": {
					"property": "connectorLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector"
					]
				}
			}
		},
		{
			"displayName": "POST /describe-connector-entity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Entity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Entity Name",
			"name": "connectorEntityName",
			"type": "string",
			"default": "",
			"description": " The entity name for that connector. ",
			"routing": {
				"send": {
					"property": "connectorEntityName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Entity"
					]
				}
			}
		},
		{
			"displayName": "Connector Type",
			"name": "connectorType",
			"type": "options",
			"default": "Salesforce",
			"description": " The type of connector application, such as Salesforce, Amplitude, and so on. ",
			"options": [
				{
					"name": "Salesforce",
					"value": "Salesforce"
				},
				{
					"name": "Singular",
					"value": "Singular"
				},
				{
					"name": "Slack",
					"value": "Slack"
				},
				{
					"name": "Redshift",
					"value": "Redshift"
				},
				{
					"name": "S 3",
					"value": "S3"
				},
				{
					"name": "Marketo",
					"value": "Marketo"
				},
				{
					"name": "Googleanalytics",
					"value": "Googleanalytics"
				},
				{
					"name": "Zendesk",
					"value": "Zendesk"
				},
				{
					"name": "Servicenow",
					"value": "Servicenow"
				},
				{
					"name": "Datadog",
					"value": "Datadog"
				},
				{
					"name": "Trendmicro",
					"value": "Trendmicro"
				},
				{
					"name": "Snowflake",
					"value": "Snowflake"
				},
				{
					"name": "Dynatrace",
					"value": "Dynatrace"
				},
				{
					"name": "Infornexus",
					"value": "Infornexus"
				},
				{
					"name": "Amplitude",
					"value": "Amplitude"
				},
				{
					"name": "Veeva",
					"value": "Veeva"
				},
				{
					"name": "Event Bridge",
					"value": "EventBridge"
				},
				{
					"name": "Lookout Metrics",
					"value": "LookoutMetrics"
				},
				{
					"name": "Upsolver",
					"value": "Upsolver"
				},
				{
					"name": "Honeycode",
					"value": "Honeycode"
				},
				{
					"name": "Customer Profiles",
					"value": "CustomerProfiles"
				},
				{
					"name": "SAPO Data",
					"value": "SAPOData"
				},
				{
					"name": "Custom Connector",
					"value": "CustomConnector"
				},
				{
					"name": "Pardot",
					"value": "Pardot"
				}
			],
			"routing": {
				"send": {
					"property": "connectorType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Entity"
					]
				}
			}
		},
		{
			"displayName": "Connector Profile Name",
			"name": "connectorProfileName",
			"type": "string",
			"default": "",
			"description": " The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ",
			"routing": {
				"send": {
					"property": "connectorProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Entity"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "apiVersion",
			"type": "string",
			"default": "",
			"description": "The version of the API that's used by the connector.",
			"routing": {
				"send": {
					"property": "apiVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Entity"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Entity"
					]
				}
			}
		},
		{
			"displayName": "POST /describe-connector-profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Connector Profile Names",
			"name": "connectorProfileNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ",
			"routing": {
				"send": {
					"property": "connectorProfileNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Connector Type",
			"name": "connectorType",
			"type": "options",
			"default": "Salesforce",
			"description": " The type of connector, such as Salesforce, Amplitude, and so on. ",
			"options": [
				{
					"name": "Salesforce",
					"value": "Salesforce"
				},
				{
					"name": "Singular",
					"value": "Singular"
				},
				{
					"name": "Slack",
					"value": "Slack"
				},
				{
					"name": "Redshift",
					"value": "Redshift"
				},
				{
					"name": "S 3",
					"value": "S3"
				},
				{
					"name": "Marketo",
					"value": "Marketo"
				},
				{
					"name": "Googleanalytics",
					"value": "Googleanalytics"
				},
				{
					"name": "Zendesk",
					"value": "Zendesk"
				},
				{
					"name": "Servicenow",
					"value": "Servicenow"
				},
				{
					"name": "Datadog",
					"value": "Datadog"
				},
				{
					"name": "Trendmicro",
					"value": "Trendmicro"
				},
				{
					"name": "Snowflake",
					"value": "Snowflake"
				},
				{
					"name": "Dynatrace",
					"value": "Dynatrace"
				},
				{
					"name": "Infornexus",
					"value": "Infornexus"
				},
				{
					"name": "Amplitude",
					"value": "Amplitude"
				},
				{
					"name": "Veeva",
					"value": "Veeva"
				},
				{
					"name": "Event Bridge",
					"value": "EventBridge"
				},
				{
					"name": "Lookout Metrics",
					"value": "LookoutMetrics"
				},
				{
					"name": "Upsolver",
					"value": "Upsolver"
				},
				{
					"name": "Honeycode",
					"value": "Honeycode"
				},
				{
					"name": "Customer Profiles",
					"value": "CustomerProfiles"
				},
				{
					"name": "SAPO Data",
					"value": "SAPOData"
				},
				{
					"name": "Custom Connector",
					"value": "CustomConnector"
				},
				{
					"name": "Pardot",
					"value": "Pardot"
				}
			],
			"routing": {
				"send": {
					"property": "connectorType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Connector Label",
			"name": "connectorLabel",
			"type": "string",
			"default": "",
			"description": "The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.",
			"routing": {
				"send": {
					"property": "connectorLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": " Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": " The pagination token for the next page of data. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connector Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /describe-connectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connectors"
					]
				}
			}
		},
		{
			"displayName": "Connector Types",
			"name": "connectorTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " The type of connector, such as Salesforce, Amplitude, and so on. ",
			"routing": {
				"send": {
					"property": "connectorTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items that should be returned in the result set. The default is 20.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": " The pagination token for the next page of data. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connectors"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connectors"
					]
				}
			}
		},
		{
			"displayName": "POST /describe-flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flow Name",
			"name": "flowName",
			"type": "string",
			"default": "",
			"description": " The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ",
			"routing": {
				"send": {
					"property": "flowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /describe-flow-execution-records",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow Execution Records"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow Execution Records"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow Execution Records"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flow Name",
			"name": "flowName",
			"type": "string",
			"default": "",
			"description": " The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ",
			"routing": {
				"send": {
					"property": "flowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow Execution Records"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": " Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow Execution Records"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": " The pagination token for the next page of data. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow Execution Records"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Flow Execution Records"
					]
				}
			}
		},
		{
			"displayName": "POST /list-connector-entities",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "Connector Profile Name",
			"name": "connectorProfileName",
			"type": "string",
			"default": "",
			"description": " The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ",
			"routing": {
				"send": {
					"property": "connectorProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "Connector Type",
			"name": "connectorType",
			"type": "options",
			"default": "Salesforce",
			"description": " The type of connector, such as Salesforce, Amplitude, and so on. ",
			"options": [
				{
					"name": "Salesforce",
					"value": "Salesforce"
				},
				{
					"name": "Singular",
					"value": "Singular"
				},
				{
					"name": "Slack",
					"value": "Slack"
				},
				{
					"name": "Redshift",
					"value": "Redshift"
				},
				{
					"name": "S 3",
					"value": "S3"
				},
				{
					"name": "Marketo",
					"value": "Marketo"
				},
				{
					"name": "Googleanalytics",
					"value": "Googleanalytics"
				},
				{
					"name": "Zendesk",
					"value": "Zendesk"
				},
				{
					"name": "Servicenow",
					"value": "Servicenow"
				},
				{
					"name": "Datadog",
					"value": "Datadog"
				},
				{
					"name": "Trendmicro",
					"value": "Trendmicro"
				},
				{
					"name": "Snowflake",
					"value": "Snowflake"
				},
				{
					"name": "Dynatrace",
					"value": "Dynatrace"
				},
				{
					"name": "Infornexus",
					"value": "Infornexus"
				},
				{
					"name": "Amplitude",
					"value": "Amplitude"
				},
				{
					"name": "Veeva",
					"value": "Veeva"
				},
				{
					"name": "Event Bridge",
					"value": "EventBridge"
				},
				{
					"name": "Lookout Metrics",
					"value": "LookoutMetrics"
				},
				{
					"name": "Upsolver",
					"value": "Upsolver"
				},
				{
					"name": "Honeycode",
					"value": "Honeycode"
				},
				{
					"name": "Customer Profiles",
					"value": "CustomerProfiles"
				},
				{
					"name": "SAPO Data",
					"value": "SAPOData"
				},
				{
					"name": "Custom Connector",
					"value": "CustomConnector"
				},
				{
					"name": "Pardot",
					"value": "Pardot"
				}
			],
			"routing": {
				"send": {
					"property": "connectorType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "Entities Path",
			"name": "entitiesPath",
			"type": "string",
			"default": "",
			"description": " This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ",
			"routing": {
				"send": {
					"property": "entitiesPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "apiVersion",
			"type": "string",
			"default": "",
			"description": "The version of the API that's used by the connector.",
			"routing": {
				"send": {
					"property": "apiVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items that the operation returns in the response.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connector Entities"
					]
				}
			}
		},
		{
			"displayName": "POST /list-connectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connectors"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations).",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token for the next page of data.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connectors"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connectors"
					]
				}
			}
		},
		{
			"displayName": "POST /list-flows",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": " Specifies the maximum number of items that should be returned in the result set. ",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": " The pagination token for next page of data. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Flows"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": " The Amazon Resource Name (ARN) of the specified flow. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": " The Amazon Resource Name (ARN) of the flow that you want to tag. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": " The tags used to organize, track, or control access for your flow. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /register-connector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Connector"
					]
				}
			}
		},
		{
			"displayName": "Connector Label",
			"name": "connectorLabel",
			"type": "string",
			"default": "",
			"description": " The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "connectorLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Connector"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description about the connector that's being registered.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Connector"
					]
				}
			}
		},
		{
			"displayName": "Connector Provisioning Type",
			"name": "connectorProvisioningType",
			"type": "options",
			"default": "LAMBDA",
			"description": "The type of provisioning that the connector supports, such as Lambda.",
			"options": [
				{
					"name": "LAMBDA",
					"value": "LAMBDA"
				}
			],
			"routing": {
				"send": {
					"property": "connectorProvisioningType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Connector"
					]
				}
			}
		},
		{
			"displayName": "Connector Provisioning Config",
			"name": "connectorProvisioningConfig",
			"type": "json",
			"default": "{\n  \"lambda\": {\n    \"lambdaArn\": {}\n  }\n}",
			"description": "Contains information about the configuration of the connector being registered.",
			"routing": {
				"send": {
					"property": "connectorProvisioningConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Connector"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Connector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Connector"
					]
				}
			}
		},
		{
			"displayName": "POST /start-flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flow Name",
			"name": "flowName",
			"type": "string",
			"default": "",
			"description": " The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ",
			"routing": {
				"send": {
					"property": "flowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Flow"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /stop-flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flow Name",
			"name": "flowName",
			"type": "string",
			"default": "",
			"description": " The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ",
			"routing": {
				"send": {
					"property": "flowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /unregister-connector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unregister Connector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Label",
			"name": "connectorLabel",
			"type": "string",
			"default": "",
			"description": "The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "connectorLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unregister Connector"
					]
				}
			}
		},
		{
			"displayName": "Force Delete",
			"name": "forceDelete",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.",
			"routing": {
				"send": {
					"property": "forceDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unregister Connector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unregister Connector"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": " The Amazon Resource Name (ARN) of the flow that you want to untag. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": " The tag keys associated with the tag that you want to remove from your flow. ",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /update-connector-profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Profile Name",
			"name": "connectorProfileName",
			"type": "string",
			"default": "",
			"description": " The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ",
			"routing": {
				"send": {
					"property": "connectorProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Mode",
			"name": "connectionMode",
			"type": "options",
			"default": "Public",
			"description": " Indicates the connection mode and if it is public or private. ",
			"options": [
				{
					"name": "Public",
					"value": "Public"
				},
				{
					"name": "Private",
					"value": "Private"
				}
			],
			"routing": {
				"send": {
					"property": "connectionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Profile Config",
			"name": "connectorProfileConfig",
			"type": "json",
			"default": "{\n  \"connectorProfileProperties\": {\n    \"Amplitude\": {},\n    \"Datadog\": {},\n    \"Dynatrace\": {},\n    \"GoogleAnalytics\": {},\n    \"Honeycode\": {},\n    \"InforNexus\": {},\n    \"Marketo\": {},\n    \"Redshift\": {},\n    \"Salesforce\": {},\n    \"ServiceNow\": {},\n    \"Singular\": {},\n    \"Slack\": {},\n    \"Snowflake\": {},\n    \"Trendmicro\": {},\n    \"Veeva\": {},\n    \"Zendesk\": {},\n    \"SAPOData\": {\n      \"applicationHostUrl\": {},\n      \"applicationServicePath\": {},\n      \"portNumber\": {},\n      \"clientNumber\": {},\n      \"logonLanguage\": {},\n      \"privateLinkServiceName\": {},\n      \"oAuthProperties\": {}\n    },\n    \"CustomConnector\": {},\n    \"Pardot\": {}\n  },\n  \"connectorProfileCredentials\": {}\n}",
			"description": " Defines the connector-specific configuration and credentials for the connector profile. ",
			"routing": {
				"send": {
					"property": "connectorProfileConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /update-connector-registration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Registration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connector Label",
			"name": "connectorLabel",
			"type": "string",
			"default": "",
			"description": "The name of the connector. The name is unique for each connector registration in your AWS account.",
			"routing": {
				"send": {
					"property": "connectorLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Registration"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description about the update that you're applying to the connector.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Registration"
					]
				}
			}
		},
		{
			"displayName": "Connector Provisioning Config",
			"name": "connectorProvisioningConfig",
			"type": "json",
			"default": "{\n  \"lambda\": {\n    \"lambdaArn\": {}\n  }\n}",
			"description": "Contains information about the configuration of the connector being registered.",
			"routing": {
				"send": {
					"property": "connectorProvisioningConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Registration"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Registration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Connector Registration"
					]
				}
			}
		},
		{
			"displayName": "POST /update-flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flow Name",
			"name": "flowName",
			"type": "string",
			"default": "",
			"description": " The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ",
			"routing": {
				"send": {
					"property": "flowName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": " A description of the flow. ",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trigger Config",
			"name": "triggerConfig",
			"type": "json",
			"default": "{\n  \"triggerProperties\": {}\n}",
			"description": " The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ",
			"routing": {
				"send": {
					"property": "triggerConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Flow Config",
			"name": "sourceFlowConfig",
			"type": "json",
			"default": "{\n  \"apiVersion\": {},\n  \"connectorProfileName\": {},\n  \"sourceConnectorProperties\": {},\n  \"incrementalPullConfig\": {}\n}",
			"description": " Contains information about the configuration of the source connector used in the flow. ",
			"routing": {
				"send": {
					"property": "sourceFlowConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Flow Config List",
			"name": "destinationFlowConfigList",
			"type": "json",
			"default": "[\n  {\n    \"apiVersion\": {},\n    \"connectorProfileName\": {},\n    \"destinationConnectorProperties\": {}\n  }\n]",
			"description": " The configuration that controls how Amazon AppFlow transfers data to the destination connector. ",
			"routing": {
				"send": {
					"property": "destinationFlowConfigList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tasks",
			"name": "tasks",
			"type": "json",
			"default": "[\n  {\n    \"sourceFields\": [\n      null\n    ],\n    \"connectorOperator\": {},\n    \"destinationField\": {},\n    \"taskType\": {},\n    \"taskProperties\": {}\n  }\n]",
			"description": " A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ",
			"routing": {
				"send": {
					"property": "tasks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Metadata Catalog Config",
			"name": "metadataCatalogConfig",
			"type": "json",
			"default": "{\n  \"glueDataCatalog\": {\n    \"roleArn\": {},\n    \"databaseName\": {},\n    \"tablePrefix\": {}\n  }\n}",
			"description": "Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.",
			"routing": {
				"send": {
					"property": "metadataCatalogConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Flow"
					]
				}
			}
		},
];

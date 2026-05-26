import {
  Alert,
  Box,
  Button,
  ExportIcon,
  LoadingIndicator,
  Rows,
  Text,
} from "@canva/app-ui-kit";
import { useFeatureSupport } from "@canva/app-hooks";
import { openDesign } from "@canva/design";
import { useState } from "react";
import { useIntl } from "react-intl";
import type { DesignExportPayload } from "src/types/design-export";
import {
  DesignExportError,
  exportCurrentPageDesign,
  saveDesignExportToServer,
  serializeDesignExport,
} from "src/utils/design-export";
import { generateDesignGraph, GraphData } from "src/api/graph-api";
import { GraphVisualizer } from "./graph_visualizer";
import { ExportElementsMessages as Messages } from "./export_elements.messages";
import * as styles from "styles/components.css";

export const ExportElements = () => {
  const intl = useIntl();
  const isSupported = useFeatureSupport();
  const canExport = isSupported(openDesign);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [exportData, setExportData] = useState<DesignExportPayload | null>(null);
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [jsonPreview, setJsonPreview] = useState("");
  const [savedFilePath, setSavedFilePath] = useState("");

  const handleExport = async () => {
    if (!canExport) {
      setError(intl.formatMessage(Messages.unsupportedFeature));
      return;
    }

    let exportedPayload: DesignExportPayload | null = null;

    try {
      setIsLoading(true);
      setError("");
      setExportData(null);
      setGraphData(null);
      setJsonPreview("");
      setSavedFilePath("");

      // 1. Export from Canva
      const payload = await exportCurrentPageDesign();
      exportedPayload = payload;
      setExportData(payload);
      setJsonPreview(serializeDesignExport(payload));

      // 2. Generate Graph from Export
      try {
        const graph = await generateDesignGraph(payload);
        setGraphData(graph);
      } catch (graphErr) {
        const reason =
          graphErr instanceof Error
            ? graphErr.message
            : intl.formatMessage(Messages.errorGeneric);
        setError(
          intl.formatMessage(Messages.errorSaveFailed, {
            reason: `Graph generation failed: ${reason}`,
          }),
        );
        return;
      }

      // 3. Save to server (optional log)
      const saveResult = await saveDesignExportToServer(payload);
      setSavedFilePath(saveResult.filePath);
    } catch (err) {
      const reason =
        err instanceof DesignExportError
          ? err.message
          : err instanceof Error
            ? err.message
            : intl.formatMessage(Messages.errorGeneric);

      if (exportedPayload) {
        setError(
          intl.formatMessage(Messages.errorSaveFailed, { reason }),
        );
      } else {
        setError(reason);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Rows spacing="2u">
      <Button
        variant="secondary"
        icon={ExportIcon}
        onClick={handleExport}
        disabled={isLoading || !canExport}
        stretch
      >
        {isLoading
          ? intl.formatMessage(Messages.exporting)
          : intl.formatMessage(Messages.buttonLabel)}
      </Button>

      {isLoading && <LoadingIndicator size="medium" />}

      {error && (
        <Alert tone="critical" onDismiss={() => setError("")}>
          {error}
        </Alert>
      )}

      {graphData && (
        <Rows spacing="1u">
          <Text size="small" variant="bold">Design Knowledge Graph</Text>
          <GraphVisualizer data={graphData} height={300} />
        </Rows>
      )}

      {exportData && !isLoading && (
        <Rows spacing="1u">
          <Text size="small" variant="bold">
            {intl.formatMessage(Messages.jsonPreviewLabel)}
          </Text>

          <Box
            padding="1u"
            background="neutralLow"
            border="standard"
            borderRadius="standard"
            className={styles.jsonPreviewContainer}
          >
            <pre className={styles.jsonPreview}>{jsonPreview}</pre>
          </Box>
        </Rows>
      )}
    </Rows>
  );
};

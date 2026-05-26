import {
  Box,
  Button,
  Column,
  Columns,
  EyedropperIcon,
  InfoIcon,
  Rows,
  Text,
} from "@canva/app-ui-kit";
import type { RichtextRange, SelectionEvent } from "@canva/design";
import { selection } from "@canva/design";
import { useEffect, useRef, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { TextDetailsMessages as Messages } from "./text_details.messages";

interface TextElementProperties {
  id: string;
  content: string;
  fontSize?: number;
  fontWeight?: string;
  textColor?: string;
  alignment?: string;
}

const extractFromRichtextRange = (
  range: RichtextRange,
  index: number,
): TextElementProperties => {
  const regions = range.readTextRegions();
  const formatting = regions.find((region) => region.formatting)?.formatting;

  return {
    id: `richtext-${index}`,
    content: range.readPlaintext(),
    fontSize: formatting?.fontSize,
    fontWeight: formatting?.fontWeight,
    textColor: formatting?.color,
    alignment: formatting?.textAlign,
  };
};

const PropertyRow = ({
  label,
  value,
}: {
  label: string;
  value: string | number | undefined;
}) => {
  if (value === undefined || value === "") {
    return null;
  }

  return (
    <Rows spacing="0.5u">
      <Text size="small" tone="secondary">
        {label}
      </Text>
      <Text size="small">{String(value)}</Text>
    </Rows>
  );
};

const TextDetailsCard = ({
  properties,
}: {
  properties: TextElementProperties;
}) => {
  const intl = useIntl();

  return (
    <Box
      padding="2u"
      border="standard"
      borderRadius="standard"
      background="neutralLow"
    >
      <Rows spacing="1u">
        {properties.content && (
          <Rows spacing="0.5u">
            <Text size="small" variant="bold">
              {intl.formatMessage(Messages.textContent)}
            </Text>
            <Box padding="1u" background="neutralSubtle" borderRadius="standard">
              <Text size="small">{properties.content}</Text>
            </Box>
          </Rows>
        )}

        <Columns spacing="2u">
          <Column>
            <PropertyRow
              label={intl.formatMessage(Messages.fontSize)}
              value={
                properties.fontSize
                  ? `${properties.fontSize} ${intl.formatMessage(Messages.px)}`
                  : undefined
              }
            />
          </Column>
          <Column>
            <PropertyRow
              label={intl.formatMessage(Messages.fontWeight)}
              value={properties.fontWeight}
            />
          </Column>
        </Columns>

        <Columns spacing="2u">
          <Column>
            <PropertyRow
              label={intl.formatMessage(Messages.alignment)}
              value={properties.alignment}
            />
          </Column>
          <Column>
            <PropertyRow
              label={intl.formatMessage(Messages.textColor)}
              value={properties.textColor}
            />
          </Column>
        </Columns>
      </Rows>
    </Box>
  );
};

export const TextDetails = () => {
  const intl = useIntl();
  const [textElements, setTextElements] = useState<TextElementProperties[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const richtextSelectionRef = useRef<SelectionEvent<"richtext"> | null>(null);
  const plaintextSelectionRef = useRef<SelectionEvent<"plaintext"> | null>(null);

  useEffect(() => {
    const unregisterRichtext = selection.registerOnChange({
      scope: "richtext",
      onChange: (event) => {
        richtextSelectionRef.current = event;
      },
    });

    const unregisterPlaintext = selection.registerOnChange({
      scope: "plaintext",
      onChange: (event) => {
        plaintextSelectionRef.current = event;
      },
    });

    return () => {
      unregisterRichtext();
      unregisterPlaintext();
    };
  }, []);

  const handleGetTextDetails = async () => {
    try {
      setIsLoading(true);
      setError("");
      setTextElements([]);

      const properties: TextElementProperties[] = [];
      const richtextEvent = richtextSelectionRef.current;

      if (richtextEvent && richtextEvent.count > 0) {
        const draft = await richtextEvent.read();
        draft.contents.forEach((range, index) => {
          properties.push(extractFromRichtextRange(range, index));
        });
      }

      const plaintextEvent = plaintextSelectionRef.current;

      if (properties.length === 0 && plaintextEvent && plaintextEvent.count > 0) {
        const draft = await plaintextEvent.read();
        draft.contents.forEach((item, index) => {
          properties.push({
            id: `plaintext-${index}`,
            content: item.text,
          });
        });
      }

      setTextElements(properties);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error";
      setError(`${intl.formatMessage(Messages.error)}: ${errorMessage}`);
      setTextElements([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Rows spacing="2u">
      <Button
        onClick={handleGetTextDetails}
        disabled={isLoading}
        variant="primary"
        icon={EyedropperIcon}
        stretch
      >
        {isLoading
          ? intl.formatMessage({
              defaultMessage: "Loading...",
              description: "Loading state for button",
            })
          : intl.formatMessage(Messages.buttonLabel)}
      </Button>

      {error && (
        <Box
          padding="1u"
          background="neutralLow"
          borderRadius="standard"
          border="critical"
        >
          <Text size="small" tone="critical">
            {error}
          </Text>
        </Box>
      )}

      {textElements.length > 0 ? (
        <Rows spacing="2u">
          <Text size="medium" variant="bold">
            <FormattedMessage
              defaultMessage="{count, plural, one {Found # text element} other {Found # text elements}}"
              description="Count of selected text elements"
              values={{ count: textElements.length }}
            />
          </Text>
          {textElements.map((properties) => (
            <TextDetailsCard key={properties.id} properties={properties} />
          ))}
        </Rows>
      ) : (
        !isLoading &&
        !error && (
          <Box
            padding="2u"
            background="neutralLow"
            borderRadius="standard"
            display="flex"
            alignItems="center"
          >
            <Columns spacing="1u" alignY="center">
              <Column width="content">
                <InfoIcon />
              </Column>
              <Column>
                <Text size="small" tone="secondary">
                  {intl.formatMessage(Messages.noTextSelected)}
                </Text>
              </Column>
            </Columns>
          </Box>
        )
      )}
    </Rows>
  );
};
